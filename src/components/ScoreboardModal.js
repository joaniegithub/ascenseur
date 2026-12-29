import React from "react";
import { withStyles } from "@material-ui/core/styles";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { useCurrentGame } from "store/actions";
import { colors } from "styles/styles";

const styles = () => ({
	overlay: {
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: "#fff",
		zIndex: 10,
		display: "flex",
		flexDirection: "column",
	},
	list: {
		width: "100%",
		maxWidth: 480,
		margin: "0 auto",
		paddingTop: "8px",
	},
	score: {
		fontSize: "24px",
		fontWeight: 600,
		minWidth: "48px",
		textAlign: "right",
	},
	winnerScore: {
		color: colors.success.main,
	},
});

const ScoreboardModal = (props) => {
	const { classes, open, onClose } = props;
	const game = useCurrentGame();

	React.useEffect(() => {
		if (!open) {
			return;
		}
		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				onClose();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, onClose]);

	const getTotal = (player) => {
		const scores = (player.scores || []).filter((s) => s !== undefined);
		return scores.length ? scores[scores.length - 1] : undefined;
	};

	const isGameDone =
		game && game.currentTurn === game.nbTurns - 1 && game.currentPhase === 3;

	let highScore;
	if (isGameDone && game.players.length) {
		highScore = Math.max.apply(
			Math,
			game.players.map((player) => getTotal(player) ?? -Infinity)
		);
	}

	const rankedPlayers = game
		? [...game.players].sort(
				(a, b) => (getTotal(b) ?? -Infinity) - (getTotal(a) ?? -Infinity)
		  )
		: [];

	if (!open) {
		return null;
	}

	return (
		<div className={classes.overlay}>
			<AppBar position="static">
				<Toolbar>
					<Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
						Score
					</Typography>
					<IconButton
						edge="end"
						color="inherit"
						onClick={onClose}
						aria-label="close"
					>
						<CloseIcon />
					</IconButton>
				</Toolbar>
			</AppBar>
			<List className={classes.list}>
				{rankedPlayers.map((player) => {
					const total = getTotal(player);
					const isWinner = isGameDone && total === highScore;
					return (
						<ListItem key={player.uid} divider>
							<ListItemText
								primary={player.name}
								primaryTypographyProps={{ variant: "h6" }}
							/>
							<span
								className={`${classes.score} ${
									isWinner ? classes.winnerScore : ""
								}`}
							>
								{total !== undefined ? total : "…"}
							</span>
						</ListItem>
					);
				})}
			</List>
		</div>
	);
};

export default withStyles(styles, { name: "ScoreboardModal" })(ScoreboardModal);
