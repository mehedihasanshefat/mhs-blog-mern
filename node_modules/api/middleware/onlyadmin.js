import jwt from "jsonwebtoken";
export const onlyadmin = async (req, res, next) => {
  try {
    console.log(req.cookies);
    // console.log("Only admin middleware triggered");
    const token = req.cookies.access_token;
    if (!token) console.log("No token found in cookies");
    if (!token) {
      return next(403, "Unathorized");
    }
    const decodeToken = jwt.verify(token, process.env.JWT_SECRET);
    if (decodeToken.role !== "admin") console.log("User role is not admin");
    if (decodeToken.role === "admin") {
      req.user = decodeToken;
      console.log("Admin access granted");
      next();
    } else {
      return next(403, "Unathorized");
    }
  } catch (error) {
    next(500, error.message);
  }
};
