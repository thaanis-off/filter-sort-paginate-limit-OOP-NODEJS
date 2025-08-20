
import { apiFeatures } from "../utils/apiFeatures.js";
import Vehicle from "../models/vehicle.js";

// export const filter = async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) - 1 || 0;
//     const limit = parseInt(req.query.limit) || 5;
//     const search = req.query.search || "";
//     let sort = req.query.sort || "rating";
//     let genre = req.query.genre || "All";

//     const genreOptions = [
//       "SUV",
//       "Sedan",
//       "Hatchback",
//       "Coupe",
//       "Convertible",
//       "Wagon",
//       "Van",
//       "Pickup",
//       "Motorcycle",
//       "Bicycle",
//     ];

//     genre === "All"
//       ? (genre = [...genreOptions])
//       : (genre = req.query.genre.split(","));
//     req.query.sort ? (sort = req.query.sort.split(",")) : (sort = [sort]);

//     let sortBy = {};
//     if (sort[1]) {
//       sortBy[sort[0]] = sort[1];
//     } else {
//       sortBy[sort[0]] = "asc";
//     }

//     const vehicles = await Vehicle.find({ name: { $regex: search, $options: "i" } })
//       .where("genre")
//       .in([...genre])
//       .sort(sortBy)
//       .skip(page * limit)
//       .limit(limit);

//     const total = await Vehicle.countDocuments({
//       genre: { $in: [...genre] },
//       name: { $regex: search, $options: "i" },
//     });

//     const response = {
//       error: false,
//       total,
//       page: page + 1,
//       limit,
//       genres: genreOptions,
//       vehicles,
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     res.status(500).json({ message: "Server Error", error: error.message });
//   }
// };

// router.get("/movies", async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) - 1 || 0;
//     const limit = parseInt(req.query.limit) || 5;
//     const search = req.query.search || "";
//     let sort = req.query.sort || "rating";
//     let genre = req.query.genre || "All";

//     const genreOptions = [
//       "Action",
//       "Romance",
//       "Fantasy",
//       "Drama",
//       "Crime",
//       "Adventure",
//       "Thriller",
//       "Sci-fi",
//       "Music",
//       "Family",
//     ];

//     genre === "All"
//       ? (genre = [...genreOptions])
//       : (genre = req.query.genre.split(","));
//     req.query.sort ? (sort = req.query.sort.split(",")) : (sort = [sort]);

//     let sortBy = {};
//     if (sort[1]) {
//       sortBy[sort[0]] = sort[1];
//     } else {
//       sortBy[sort[0]] = "asc";
//     }

//     const movies = await Movie.find({ name: { $regex: search, $options: "i" } })
//       .where("genre")
//       .in([...genre])
//       .sort(sortBy)
//       .skip(page * limit)
//       .limit(limit);

//     const total = await Movie.countDocuments({
//       genre: { $in: [...genre] },
//       name: { $regex: search, $options: "i" },
//     });

//     const response = {
//       error: false,
//       total,
//       page: page + 1,
//       limit,
//       genres: genreOptions,
//       movies,
//     };

//     res.status(200).json(response);
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ error: true, message: "Internal Server Error" });
//   }
// });

// export const getAllWithFilter = async (req, res) => {
//   try {
//     const queryObj = { ...req.query }; 
//     const excludeFileds = ["sort", "page", "limit", "fields"];
//     excludeFileds.forEach((field) => delete queryObj[field]);

//     // replace with $ ex: gte -> $gte
//     let queryStr = JSON.stringify(queryObj);
//     queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);
//     const filter = JSON.parse(queryStr);

//     //apply filters: find({ $gte: 1000 }, make: "Toyota" })
//     let query = Vehicle.find(filter);

//     // SORTING_LOGIC: ?sort=field1,-field2
//     if (req.query.sort) {
//       const sortBy = req.query.sort.split(",").join(" ");
//       query = query.sort(sortBy);
//     } else {
//       query = query.sort("-createdAt");
//     }

//     // LIMITING_FIELDS: choose only required fields
//     if (req.query.fields) {
//       const fields = req.query.fields.split(",").join(" ");
//       query = query.select(fields);
//     } else {
//       query = query.select("-__v");
//     }

//     // PAGINATION
//     const page = req.query.page * 1 || 1;
//     const limit = req.query.limit * 1 || 10;
//     const skip = (page - 1) * limit;
//     query = query.skip(skip).limit(limit);

//     if (req.query.page) {
//       const vehicleCount = await Vehicle.countDocuments();
//       if (skip >= vehicleCount) {
//         throw new Error("This page does not exist!");
//       }
//     }

//     const vehicles = await query;
//     res.status(200).json({
//       status: "success",
//       length: vehicles.length,
//       // vehicleCount,
//       data: {
//         vehicles,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({
//       status: "error",
//       message: error.message,
//     });
//   }
// };

export const getAllWithFilter = async (req, res) => {
  try {
    const features = new apiFeatures(Vehicle.find(), req.query)
      .filter()
      .sort()
      .limit()
      .paginate();

    const vehicles = await features.query;  // ✅ executes query

    res.status(200).json({
      status: "success",
      length: vehicles.length,
      data: { vehicles },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
};
