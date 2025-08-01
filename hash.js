const bcrypt = require('bcryptjs');

(async () => {
  const hashed = await bcrypt.hash('12345678', 10);
  console.log('Hashed password:', hashed);
})();




// admin manual entry

// {
//   "_id": {
//     "$oid": "687f409fd633622b5269e935"
//   },
//   "name": "Admin",
//   "email": "admin@gmail.com",
//   "password": "$2b$10$pSG/T6p3jaCGb7qn55Yg8O.Qpad3XOIKN9lX702lAo3.FdwPVTi1W",
//   "verified": true,
//   "role": "admin",
//   "createdAt": {
//     "$date": "2025-07-18T18:46:00.812Z"
//   },
//   "updatedAt": {
//     "$date": "2025-07-18T18:46:00.812Z"
//   },
//   "__v": 0
// }