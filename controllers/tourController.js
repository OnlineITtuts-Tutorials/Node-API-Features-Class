// const fs = require('fs');

// const tours = JSON.parse(
//   fs.readFileSync(`${__dirname}./../dev-data/data/tours-simple.json`, 'utf-8')
// );

// // Check Validation
// exports.checkId = (req, res, next) => {
//   if (req.params.id * 1 > tours.length) {
//     return res.status(404).json({
//       status: 'failed',
//       message: 'Invalid Id',
//     });
//   }
//   next();
// };

// exports.checkBody = (req, res, next) => {
//   if (!req.body.name || !req.body.price) {
//     return res.status(400).json({
//       status: 'fail',
//       message: 'Missing Name or Price',
//     });
//   }
//   next();
// };

// // get request
// exports.getAllTours = (req, res) => {
//   console.log(req.requestTime);
//   res.status(200).json({
//     status: 'Success',
//     result: tours.length,
//     data: { tours },
//   });
// };

// // post request
// exports.createTour = (req, res) => {
//   const newId = tours[tours.length - 1].id + 1;
//   const newTours = Object.assign({ id: newId }, req.body);
//   tours.push(newTours);

//   fs.writeFile(
//     `${__dirname}/dev-data/data/tours-simple.json`,
//     JSON.stringify(tours),
//     (error) => {
//       res.status(201).json({
//         status: 'success',
//         data: { tour: newTours },
//       });
//     }
//   );
// };

// exports.getTour = (req, res) => {
//   const id = req.params.id * 1;
//   const tour = tours.find((el) => el.id === id);

//   if (id > tours.length) {
//     return res.status(404).json({
//       status: 'fail',
//       message: 'Invalid ID',
//     });
//   }
//   res.status(200).json({
//     status: 'success',
//     data: { tour },
//   });
// };

// exports.updateTour = (req, res) => {
//   if (req.params.id * 1 > tours.length) {
//     return res.status(404).json({
//       status: 'fail',
//       message: 'invalid id',
//     });
//   }

//   res.status(200).json({
//     status: 'success',
//     data: { tours: 'Updated Here' },
//   });
// };

// exports.deleteTour = (req, res) => {
//   if (req.params.id * 1 > tours.length) {
//     return res.status(404).json({
//       status: 'fail',
//       message: 'Invalid Id',
//     });
//   }

//   res.status(204).json({
//     status: 'success',
//     data: null,
//   });
// };

const Tour = require('./../model/tourModel');
const ApiFeatures = require('./../utils/apiFeatures');

// middleware: aliasTopTours
exports.aliasTopTours = (req, res, next) => {
  // Save defaults separately, don't touch req.query
  req.aliasQuery = {
    limit: '5',
    sort: '-ratingsAverage,price',
    fields: 'name,price,ratingsAverage,summary,difficulty',
  };
  next();
};

exports.createTour = async (req, res) => {
  try {
    const newTour = await Tour.create(req.body);
    res.status(201).json({
      status: 'success',
      data: {
        Tour: newTour,
      },
    });
  } catch (error) {
    res.status(404).json({
      status: 'failed',
      Message: 'Invalid Data send',
    });
  }
};

exports.getAllTours = async (req, res) => {
  try {
    // Merge alias query + user query
    const mergedQuery = { ...req.aliasQuery, ...req.query };

    // 3. Use ApiFeatures with the final filter
    const features = new ApiFeatures(Tour.find(), mergedQuery)
      .sort()
      .filter()
      .limit()
      .pagination();

    const tours = await features.query;

    res.status(200).json({
      status: 'success',
      totalRecords: tours.length,
      data: { tours },
    });
  } catch (error) {
    console.error('ERROR:', error.message);
    res.status(400).json({
      status: 'failed',
      message: error.message,
    });
  }
};

exports.getTour = async (req, res) => {
  try {
    res.status(200).json({
      status: 'success',
      data: {
        result: 'deleted',
      },
    });
  } catch (error) {
    res.status(404).json({
      status: 'failed',
      Message: 'Invalid Data send',
    });
  }
};

exports.updateTour = async (req, res) => {
  try {
    res.status(200).json({
      status: 'success',
      data: {
        result: 'Updated',
      },
    });
  } catch (error) {
    res.status(404).json({
      status: 'failed',
      Message: 'Invalid Data send',
    });
  }
};

exports.deleteTour = async (req, res) => {
  try {
    res.status(201).json({
      status: 'success',
      data: {
        result: 'deleted',
      },
    });
  } catch (error) {
    res.status(404).json({
      status: 'failed',
      Message: 'Invalid Data send',
    });
  }
};
