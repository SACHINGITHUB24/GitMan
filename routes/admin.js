// // const express = require('express');
// // const router  = express.Router();
// // const Result  = require('../models/Result');

// // const semLabels = {
// //   'I_II':   { sem1Name: 'I SEMESTER',   sem2Name: 'II SEMESTER'  },
// //   'III_IV': { sem1Name: 'III SEMESTER', sem2Name: 'IV SEMESTER'  },
// //   'V_VI':   { sem1Name: 'V SEMESTER',   sem2Name: 'VI SEMESTER'  }
// // };

// // router.get('/admin/add-result', (req, res) => {
// //   res.render('admin/add-result', { success: null, error: null });
// // });

// // router.post('/admin/add-result', async (req, res) => {
// //   try {
// //     const {
// //       rollNumber, enrollmentNo, studentName, fatherName,
// //       instituteName, course, studentStatus,
// //       semesterPair,
// //       carryOverPapers, yearLabel, maximumMarks, marksObtain,
// //       result: resultStatus, dateOfDeclaration
// //     } = req.body;

// //     // Auto-set semester labels from semesterPair — no need for hidden fields
// //     const labels = semLabels[semesterPair] || { sem1Name: 'I SEMESTER', sem2Name: 'II SEMESTER' };
// //     const sem1Name = labels.sem1Name;
// //     const sem2Name = labels.sem2Name;

// //     console.log('💾 Saving result for rollNumber:', rollNumber, '| semesterPair:', semesterPair);

// //     const toArray = val => {
// //       if (!val) return [];
// //       return Array.isArray(val) ? val : [val];
// //     };

// //     const s1Codes     = toArray(req.body.s1Code);
// //     const s1ExtMM     = toArray(req.body.s1ExtMM);
// //     const s1ExtMarks  = toArray(req.body.s1ExtMarks);
// //     const s1SessMM    = toArray(req.body.s1SessMM);
// //     const s1SessMarks = toArray(req.body.s1SessMarks);
// //     const s1Total     = toArray(req.body.s1Total);

// //     const sem1Subjects = s1Codes.map((code, i) => ({
// //       subjectCode: code,
// //       extMM:       s1ExtMM[i]     || '--',
// //       extMarks:    s1ExtMarks[i]  || '--',
// //       sessMM:      s1SessMM[i]    || '--',
// //       sessMarks:   s1SessMarks[i] || '--',
// //       total:       s1Total[i]     || '--'
// //     }));

// //     const s2Codes     = toArray(req.body.s2Code);
// //     const s2ExtMM     = toArray(req.body.s2ExtMM);
// //     const s2ExtMarks  = toArray(req.body.s2ExtMarks);
// //     const s2SessMM    = toArray(req.body.s2SessMM);
// //     const s2SessMarks = toArray(req.body.s2SessMarks);
// //     const s2Total     = toArray(req.body.s2Total);

// //     const sem2Subjects = s2Codes.map((code, i) => ({
// //       subjectCode: code,
// //       extMM:       s2ExtMM[i]     || '--',
// //       extMarks:    s2ExtMarks[i]  || '--',
// //       sessMM:      s2SessMM[i]    || '--',
// //       sessMarks:   s2SessMarks[i] || '--',
// //       total:       s2Total[i]     || '--'
// //     }));

// //     const data = {
// //       enrollmentNo, studentName, fatherName, instituteName,
// //       course, studentStatus: studentStatus || 'Regular',
// //       semesterPair, sem1Name, sem2Name,
// //       sem1Subjects, sem2Subjects,
// //       carryOverPapers: carryOverPapers || '',
// //       yearLabel: yearLabel || 'FIRST YEAR',
// //       maximumMarks, marksObtain,
// //       result: resultStatus, dateOfDeclaration
// //     };

// //     const existing = await Result.findOne({ rollNumber: rollNumber.trim(), semesterPair });
// //     if (existing) {
// //       await Result.findOneAndUpdate({ rollNumber: rollNumber.trim(), semesterPair }, data);
// //       return res.render('admin/add-result', { success: '✅ Result updated successfully!', error: null });
// //     }

// //     await new Result({ rollNumber: rollNumber.trim(), ...data }).save();
// //     console.log('✅ Saved successfully!');
// //     res.render('admin/add-result', { success: '✅ Result added successfully!', error: null });

// //   } catch (err) {
// //     console.error('❌ Admin error:', err.message);
// //     res.render('admin/add-result', { success: null, error: 'Something went wrong: ' + err.message });
// //   }
// // });

// // module.exports = router;



// const express = require('express');
// const router  = express.Router();
// const Result  = require('../models/Result');

// const semLabels = {
//   'I_II':   { sem1Name: 'I SEMESTER',   sem2Name: 'II SEMESTER'  },
//   'III_IV': { sem1Name: 'III SEMESTER', sem2Name: 'IV SEMESTER'  },
//   'V_VI':   { sem1Name: 'V SEMESTER',   sem2Name: 'VI SEMESTER'  }
// };

// router.get('/admin/add-result', (req, res) => {
//   res.render('admin/add-result', { success: null, error: null });
// });

// router.post('/admin/add-result', async (req, res) => {
//   try {
//     const {
//       rollNumber, enrollmentNo, studentName, fatherName,
//       course, studentStatus,
//       semesterPair,
//       carryOverPapers, yearLabel, maximumMarks, marksObtain,
//       result: resultStatus, dateOfDeclaration
//     } = req.body;

//     // Auto-set semester labels from semesterPair — no need for hidden fields
//     const labels = semLabels[semesterPair] || { sem1Name: 'I SEMESTER', sem2Name: 'II SEMESTER' };
//     const sem1Name = labels.sem1Name;
//     const sem2Name = labels.sem2Name;

//     console.log('💾 Saving result for rollNumber:', rollNumber, '| semesterPair:', semesterPair);

//     const toArray = val => {
//       if (!val) return [];
//       return Array.isArray(val) ? val : [val];
//     };

//     const s1Codes     = toArray(req.body.s1Code);
//     const s1ExtMM     = toArray(req.body.s1ExtMM);
//     const s1ExtMarks  = toArray(req.body.s1ExtMarks);
//     const s1SessMM    = toArray(req.body.s1SessMM);
//     const s1SessMarks = toArray(req.body.s1SessMarks);
//     const s1Total     = toArray(req.body.s1Total);

//     const sem1Subjects = s1Codes.map((code, i) => ({
//       subjectCode: code,
//       extMM:       s1ExtMM[i]     || '--',
//       extMarks:    s1ExtMarks[i]  || '--',
//       sessMM:      s1SessMM[i]    || '--',
//       sessMarks:   s1SessMarks[i] || '--',
//       total:       s1Total[i]     || '--'
//     }));

//     const s2Codes     = toArray(req.body.s2Code);
//     const s2ExtMM     = toArray(req.body.s2ExtMM);
//     const s2ExtMarks  = toArray(req.body.s2ExtMarks);
//     const s2SessMM    = toArray(req.body.s2SessMM);
//     const s2SessMarks = toArray(req.body.s2SessMarks);
//     const s2Total     = toArray(req.body.s2Total);

//     const sem2Subjects = s2Codes.map((code, i) => ({
//       subjectCode: code,
//       extMM:       s2ExtMM[i]     || '--',
//       extMarks:    s2ExtMarks[i]  || '--',
//       sessMM:      s2SessMM[i]    || '--',
//       sessMarks:   s2SessMarks[i] || '--',
//       total:       s2Total[i]     || '--'
//     }));

//     const data = {
//       enrollmentNo, studentName, fatherName,
//       course, studentStatus: studentStatus || 'Regular',
//       semesterPair, sem1Name, sem2Name,
//       sem1Subjects, sem2Subjects,
//       carryOverPapers: carryOverPapers || '',
//       yearLabel: yearLabel || 'FIRST YEAR',
//       maximumMarks, marksObtain,
//       result: resultStatus, dateOfDeclaration
//     };

//     const existing = await Result.findOne({ rollNumber: rollNumber.trim(), semesterPair });
//     if (existing) {
//       await Result.findOneAndUpdate({ rollNumber: rollNumber.trim(), semesterPair }, data);
//       return res.render('admin/add-result', { success: '✅ Result updated successfully!', error: null });
//     }

//     await new Result({ rollNumber: rollNumber.trim(), ...data }).save();
//     console.log('✅ Saved successfully!');
//     res.render('admin/add-result', { success: '✅ Result added successfully!', error: null });

//   } catch (err) {
//     console.error('❌ Admin error:', err.message);
//     res.render('admin/add-result', { success: null, error: 'Something went wrong: ' + err.message });
//   }
// });

// module.exports = router;




// const express = require('express');
// const router  = express.Router();
// const multer  = require('multer');
// const path    = require('path');
// const Result  = require('../models/Result');

// // Multer setup - save logo to public/uploads
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, path.join(__dirname, '../public/uploads')),
//   filename: (req, file, cb) => {
//     const unique = Date.now() + '-' + Math.round(Math.random() * 1e6);
//     cb(null, unique + path.extname(file.originalname));
//   }
// });
// const upload = multer({
//   storage,
//   limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
//   fileFilter: (req, file, cb) => {
//     const allowed = /jpeg|jpg|png|gif|svg|webp/;
//     const ext = allowed.test(path.extname(file.originalname).toLowerCase());
//     const mime = allowed.test(file.mimetype);
//     if (ext && mime) return cb(null, true);
//     cb(new Error('Only image files are allowed!'));
//   }
// });

// const semLabels = {
//   'I_II':   { sem1Name: 'I SEMESTER',   sem2Name: 'II SEMESTER'  },
//   'III_IV': { sem1Name: 'III SEMESTER', sem2Name: 'IV SEMESTER'  },
//   'V_VI':   { sem1Name: 'V SEMESTER',   sem2Name: 'VI SEMESTER'  }
// };

// router.get('/admin/add-result', (req, res) => {
//   res.render('admin/add-result', { success: null, error: null });
// });

// router.post('/admin/add-result', upload.single('logoFile'), async (req, res) => {
//   try {
//     const {
//       rollNumber, enrollmentNo, studentName, fatherName,
//       course, studentStatus, semesterPair,
//       carryOverPapers, yearLabel, maximumMarks, marksObtain,
//       result: resultStatus, dateOfDeclaration
//     } = req.body;

//     const labels = semLabels[semesterPair] || { sem1Name: 'I SEMESTER', sem2Name: 'II SEMESTER' };

//     console.log('💾 Saving result for rollNumber:', rollNumber, '| semesterPair:', semesterPair);

//     const toArray = val => {
//       if (!val) return [];
//       return Array.isArray(val) ? val : [val];
//     };

//     const sem1Subjects = toArray(req.body.s1Code).map((code, i) => ({
//       subjectCode: code,
//       extMM:       toArray(req.body.s1ExtMM)[i]     || '--',
//       extMarks:    toArray(req.body.s1ExtMarks)[i]  || '--',
//       sessMM:      toArray(req.body.s1SessMM)[i]    || '--',
//       sessMarks:   toArray(req.body.s1SessMarks)[i] || '--',
//       total:       toArray(req.body.s1Total)[i]     || '--'
//     }));

//     const sem2Subjects = toArray(req.body.s2Code).map((code, i) => ({
//       subjectCode: code,
//       extMM:       toArray(req.body.s2ExtMM)[i]     || '--',
//       extMarks:    toArray(req.body.s2ExtMarks)[i]  || '--',
//       sessMM:      toArray(req.body.s2SessMM)[i]    || '--',
//       sessMarks:   toArray(req.body.s2SessMarks)[i] || '--',
//       total:       toArray(req.body.s2Total)[i]     || '--'
//     }));

//     // Logo: use newly uploaded, or keep existing, or empty
//     let logoPath = '';
//     const existing = await Result.findOne({ rollNumber: rollNumber.trim(), semesterPair });
//     if (req.file) {
//       logoPath = '/uploads/' + req.file.filename;
//     } else if (existing && existing.logoPath) {
//       logoPath = existing.logoPath;
//     }

//     const data = {
//       enrollmentNo, studentName, fatherName,
//       course, studentStatus: studentStatus || 'Regular',
//       semesterPair, sem1Name: labels.sem1Name, sem2Name: labels.sem2Name,
//       sem1Subjects, sem2Subjects,
//       carryOverPapers: carryOverPapers || '',
//       yearLabel: yearLabel || 'FIRST YEAR',
//       maximumMarks, marksObtain,
//       result: resultStatus, dateOfDeclaration,
//       logoPath
//     };

//     if (existing) {
//       await Result.findOneAndUpdate({ rollNumber: rollNumber.trim(), semesterPair }, data);
//       return res.render('admin/add-result', { success: '✅ Result updated successfully!', error: null });
//     }

//     await new Result({ rollNumber: rollNumber.trim(), ...data }).save();
//     console.log('✅ Saved successfully!');
//     res.render('admin/add-result', { success: '✅ Result added successfully!', error: null });

//   } catch (err) {
//     console.error('❌ Admin error:', err.message);
//     res.render('admin/add-result', { success: null, error: 'Something went wrong: ' + err.message });
//   }
// });

// module.exports = router;





const express = require('express');
const router  = express.Router();
const multer  = require('multer');
const path    = require('path');
const Result  = require('../models/Result');

// Multer setup - save logo to public/uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../public/uploads')),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e6);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|svg|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) return cb(null, true);
    cb(new Error('Only image files are allowed!'));
  }
});

const semLabels = {
  'I_II':   { sem1Name: 'I SEMESTER',   sem2Name: 'II SEMESTER'  },
  'III_IV': { sem1Name: 'III SEMESTER', sem2Name: 'IV SEMESTER'  },
  'V_VI':   { sem1Name: 'V SEMESTER',   sem2Name: 'VI SEMESTER'  }
};

router.get('/admin/add-result', (req, res) => {
  res.render('admin/add-result', { success: null, error: null });
});

router.post('/admin/add-result', upload.single('logoFile'), async (req, res) => {
  try {
    const {
      rollNumber, enrollmentNo, studentName, fatherName,
      course, studentStatus, semesterPair,
      carryOverPapers, yearLabel, maximumMarks, marksObtain,
      result: resultStatus, dateOfDeclaration
    } = req.body;

    const labels = semLabels[semesterPair] || { sem1Name: 'I SEMESTER', sem2Name: 'II SEMESTER' };

    console.log('💾 Saving result for rollNumber:', rollNumber, '| semesterPair:', semesterPair);

    const toArray = val => {
      if (!val) return [];
      return Array.isArray(val) ? val : [val];
    };

    const sem1Subjects = toArray(req.body.s1Code).map((code, i) => ({
      subjectCode: code,
      extMM:       toArray(req.body.s1ExtMM)[i]     || '--',
      extMarks:    toArray(req.body.s1ExtMarks)[i]  || '--',
      sessMM:      toArray(req.body.s1SessMM)[i]    || '--',
      sessMarks:   toArray(req.body.s1SessMarks)[i] || '--',
      total:       toArray(req.body.s1Total)[i]     || '--'
    }));

    const sem2Subjects = toArray(req.body.s2Code).map((code, i) => ({
      subjectCode: code,
      extMM:       toArray(req.body.s2ExtMM)[i]     || '--',
      extMarks:    toArray(req.body.s2ExtMarks)[i]  || '--',
      sessMM:      toArray(req.body.s2SessMM)[i]    || '--',
      sessMarks:   toArray(req.body.s2SessMarks)[i] || '--',
      total:       toArray(req.body.s2Total)[i]     || '--'
    }));

    // Logo: use newly uploaded, or keep existing, or empty
    let logoPath = '';
    const existing = await Result.findOne({ rollNumber: rollNumber.trim(), semesterPair });
    if (req.file) {
      logoPath = '/uploads/' + req.file.filename;
    } else if (existing && existing.logoPath) {
      logoPath = existing.logoPath;
    }

    const data = {
      enrollmentNo, studentName, fatherName,
      course, studentStatus: studentStatus || 'Regular',
      semesterPair, sem1Name: labels.sem1Name, sem2Name: labels.sem2Name,
      sem1Subjects, sem2Subjects,
      carryOverPapers: carryOverPapers || '',
      yearLabel: yearLabel || 'FIRST YEAR',
      maximumMarks, marksObtain,
      result: resultStatus, dateOfDeclaration,
      logoPath
    };

    if (existing) {
      await Result.findOneAndUpdate({ rollNumber: rollNumber.trim(), semesterPair }, data);
      return res.render('admin/add-result', { success: '✅ Result updated successfully!', error: null });
    }

    await new Result({ rollNumber: rollNumber.trim(), ...data }).save();
    console.log('✅ Saved successfully!');
    res.render('admin/add-result', { success: '✅ Result added successfully!', error: null });

  } catch (err) {
    console.error('❌ Admin error:', err.message);
    res.render('admin/add-result', { success: null, error: 'Something went wrong: ' + err.message });
  }
});

module.exports = router;

// ─── GET Admin Settings ───────────────────────────────────────────────────────
const Settings = require('../models/Settings');

router.get('/admin/settings', async (req, res) => {
  const settings = await Settings.findOne() || { siteLogo: '' };
  res.render('admin/settings', { success: null, error: null, settings });
});

router.post('/admin/settings', upload.single('siteLogo'), async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) settings = new Settings();

    if (req.file) {
      settings.siteLogo = '/uploads/' + req.file.filename;
      await settings.save();
    }

    res.render('admin/settings', {
      success: '✅ Site logo updated successfully!',
      error: null,
      settings
    });
  } catch (err) {
    console.error(err);
    const settings = await Settings.findOne() || { siteLogo: '' };
    res.render('admin/settings', { success: null, error: 'Something went wrong: ' + err.message, settings });
  }
});