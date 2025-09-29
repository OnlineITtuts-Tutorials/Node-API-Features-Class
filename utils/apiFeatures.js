class ApiFeatures {
  constructor(query, queryString) {
    this.query = query; // Mongoose query (Tour.find())
    this.queryString = queryString; // Merged query (req.query + aliasQuery)
  }

  filter() {
    // 1️⃣ Copy query and exclude fields for special options
    const queryObj = { ...this.queryString };
    const excludeFields = ['page', 'sort', 'limit', 'fields'];
    excludeFields.forEach((el) => delete queryObj[el]);

    // 2️⃣ Build Mongoose final query
    const finalQuery = {};
    for (const key in queryObj) {
      if (key.includes('[')) {
        const parts = key.replace(/\[|\]/g, ' ').split(' ').filter(Boolean);
        const field = parts[0];
        const operator = `$${parts[1]}`;
        if (!finalQuery[field]) finalQuery[field] = {};
        finalQuery[field][operator] = queryObj[key];
      } else {
        finalQuery[key] = queryObj[key];
      }
    }

    // 3️⃣ Apply the filter to the Mongoose query
    this.query = this.query.find(finalQuery);

    return this;
  }

  sort() {
    // Sorting
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  limit() {
    // Field limiting
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v');
    }
    return this;
  }

  pagination() {
    // Pagination
    const page = this.queryString.page * 1 || 1;
    const limit = this.queryString.limit * 1 || 100;
    const skip = (page - 1) * limit;
    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

module.exports = ApiFeatures;
