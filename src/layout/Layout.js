import { withStyles } from "@material-ui/core/styles";
import { Container } from "@mui/material";
import Header from "layout//Header";
import Footer from "layout/Footer";
import * as React from "react";

const images = [
	"arab_tile",
	"bush",
	"circuit",
	"full-bloom",
	"gplaypattern",
	"greek-vase",
	"herringbone",
	"hotel-wallpaper",
	"more-leaves",
	"moroccan-flower",
	"moroccan-flower-dark",
	"morocco-blue",
	"new_year_background",
	"regal",
	"ripples",
	"tree_bark",
	"trees",
];

const styles = (theme) => ({
	container: {
		position: "relative",
		backgroundColor: "#F5F3EF",
		margin: "0",
		padding: "0 !important",

		minHeight: "100%",
		display: "flex !important",
		flexDirection: "column",
		"@media (min-width: 901px)": {
			border: "#E8E4D9 1px solid",
			borderRadius: "18px",
			boxShadow: "0 12px 40px rgba(43, 76, 94, 0.1)",
			overflow: "hidden",
			minHeight: "initial",
		},
	},
	// ["@media (mmin-width: 900px)"]: {
	// 	// eslint-disable-line no-useless-computed-key
	// 	minHeight: "initial",
	// },

	main: {
		// margin: "0 16px",
		flexGrow: 1,
	},
});

const Layout = (props) => {
	const { classes, deferredPrompt } = props;

	return (
		<Container className={classes.container} maxWidth="md">
			<Header images={images} deferredPrompt={deferredPrompt} />
			<div className={classes.main}>{props.children}</div>
			<Footer />
		</Container>
	);
};
export default withStyles(styles, { name: "Layout" })(Layout);
