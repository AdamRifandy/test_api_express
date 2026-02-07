import express from "express";
import morgan from "morgan";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

const route = express.Router();
const myRoute = (req, res) => {
	try {
		return res.json({ message: process.env.MESSAGE });
	} catch (err) {
		return res.status(500).json({ message: err.message, data: err });
	}
}

route.get("/test", myRoute);

app.use("/api", route);

app.listen(process.env.PORT, () => {
	console.log(`Running application on port ${process.env.PORT}.`);
});
