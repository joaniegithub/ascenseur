import { withStyles } from "@material-ui/core/styles";
import { wrapperForAbsolute, mainPadding, colors } from "styles/styles";
import ElevatorIcon from "@mui/icons-material/Elevator";
import * as React from "react";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import LockIcon from "@mui/icons-material/Lock";
import { useCurrentGame, changeOverrideMode } from "store/actions";
import { useDispatch } from "react-redux";
import IconButton from "@mui/material/IconButton";
import InstallMobileIcon from "@mui/icons-material/InstallMobile";
import InstallDesktopIcon from "@mui/icons-material/InstallDesktop";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import { Button } from "@mui/material";
import { newGame } from "store/actions";

const styles = () => ({
	header: {
		position: "relative",
		display: "flex !important",
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		...wrapperForAbsolute,
		...mainPadding,
		backgroundColor: "#F5F3EF",
		paddingTop: "4px",
		paddingBottom: "4px",
	},
	mainTitle: {
		fontFamily: "Staatliches",
		fontSize: "24px",
		lineHeight: "40px",
		margin: "0",
		display: "flex",
		alignItems: "center",
	},
});

const Header = (props) => {
	const { classes, deferredPrompt } = props;
	const game = useCurrentGame();
	const dispatch = useDispatch();

	const [showInstallButton, setShowInstallButton] = React.useState(true);
	const [confirmCancelGameOpen, setConfirmCancelGameOpen] = React.useState(false);

	const handleClickLock = () => {
		dispatch(changeOverrideMode());
	};

	const handleCancelGame = () => {
		setConfirmCancelGameOpen(true);
	};
	const handleConfirmCancelGameClose = () => {
		setConfirmCancelGameOpen(false);
		dispatch(newGame());
	};
	const handleConfirmCancelGameDisagree = () => {
		setConfirmCancelGameOpen(false);
	};

	const isGameDone =
		game && game.currentTurn === game.nbTurns - 1 && game.currentPhase === 3;

	const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
		navigator.userAgent
	);

	// Installation must be done by a user gesture! Here, the button click
	const handleClickInstall = (e) => {
		// hide our user interface that shows our A2HS button
		// Show the prompt
		deferredPrompt.prompt();
		// Wait for the user to respond to the prompt
		deferredPrompt.userChoice.then((choiceResult) => {
			if (choiceResult.outcome === "accepted") {
				console.log("User accepted the A2HS prompt");
				setShowInstallButton(false);
			} else {
				console.log("User dismissed the A2HS prompt");
			}
		});
	};

	return (
		<div className={classes.header}>
			<h1 className={classes.mainTitle}>
				<ElevatorIcon
					color="primary"
					sx={{
						fontSize: 32,
						marginRight: "4px",
					}}
				/>
				Ascenseur Compagnon
			</h1>

			<div>
				{game && !isGameDone && (
					<IconButton
						aria-label="abandonner"
						onClick={handleCancelGame}
						size="small"
						sx={{
							color: "#ccc",
						}}
					>
						<ExitToAppIcon />
					</IconButton>
				)}

				{game && (
					<IconButton
						aria-label="close"
						onClick={handleClickLock}
						size="small"
						sx={{
							color: "#ccc",
						}}
					>
						{game.overrideMode ? <LockOpenIcon /> : <LockIcon />}
					</IconButton>
				)}

				{deferredPrompt && showInstallButton && (
					<IconButton
						aria-label="close"
						onClick={handleClickInstall}
						size="small"
						sx={{
							color: "#ccc",
						}}
					>
						{isMobile ? <InstallMobileIcon /> : <InstallDesktopIcon />}
					</IconButton>
				)}
			</div>

			<Dialog
				open={confirmCancelGameOpen}
				onClose={handleConfirmCancelGameClose}
				aria-labelledby="alert-dialog-title"
			>
				<DialogTitle id="alert-dialog-title">{`Abandonner la partie?`}</DialogTitle>
				<DialogActions>
					<Button variant="outlined" onClick={handleConfirmCancelGameDisagree}>
						Non
					</Button>
					<Button
						variant="contained"
						onClick={handleConfirmCancelGameClose}
						autoFocus
					>
						Oui
					</Button>
				</DialogActions>
			</Dialog>

			{/*<div className={classes.bgSwitcherContainer}>
				<IconButton onClick={handlePreviousBg}>
					<ArrowBackIosNewIcon />
				</IconButton>
				<IconButton onClick={handleNextBg}>
					<ArrowForwardIosIcon />
				</IconButton>
			</div>*/}
		</div>
	);
};

export default withStyles(styles, { name: "Header" })(Header);
