export class apiFeatures {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }

  filter() {
    const queryObj = { ...this.queryStr }; // copy the query object
    const excludeFileds = ["sort", "page", "limit", "fields"];
    excludeFileds.forEach((field) => delete queryObj[field]);

    // replace with $ ex: gte -> $gte
    let queryString = JSON.stringify(queryObj);
    queryString = queryString.replace(  /\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);
    const filter = JSON.parse(queryString);

    //apply filters: find({ $gte: 1000 }, make: "Toyota" })
    this.query = this.query.find(filter);

    return this;
  }

  // SORTING_LOGIC: ?sort=field1,-field2
  sort() {
    if (this.queryStr.sort) {
      const sortBy = this.queryStr.sort.split(",").join(" ");
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort("-createdAt");
    }

    return this;
  }

  // LIMITING_FIELDS: choose only required fields
  limit() {
    if (this.queryStr.fields) {
      const fields = this.queryStr.fields.split(",").join(" ");
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select("-__v");
    }

    return this;
  }

  paginate() {
    const page = this.queryStr.page * 1 || 1;
    const limit = this.queryStr.limit * 1 || 10;
    const skip = (page - 1) * limit;
    this.query = this.query.skip(skip).limit(limit);

    // if (this.queryStr.page) {
    //   const vehicleCount = await this.query.countDocuments();
    //   if (skip >= vehicleCount) {
    //     throw new Error("This page does not exist!");
    //   }
    // }

    return this;
  }
}

// export default apiFeatures;
