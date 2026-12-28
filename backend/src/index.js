import { databaseConnect } from "./db/index.js";
import { app } from "./app.js";

databaseConnect()
  .then(() => {
    app.listen(process.env.PORT || 3000, () => {
      console.log(`app is listining at port ${process.env.PORT || 3000}`);
    });
  })
  .catch((error) => {
    console.log("applistining::error", error);
  });
