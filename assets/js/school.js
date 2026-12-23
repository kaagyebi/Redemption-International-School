/*
  SCHOOL DETAILS
  Everything the school may need to correct is in this one file.
  Leave a value as '' (empty) and the site hides it, so nothing half-finished shows.
*/
window.SCHOOL = {
  // Contact
  phone: '',        // example: '+233 24 123 4567'. While empty, the contact page says "Number coming soon"
  whatsapp: '',     // digits only with country code, example: '233241234567'. Turns on the WhatsApp buttons
  email: 'info@redemptionintschool.edu.gh',
  address: 'Suame Roundabout Rd, New Suame, Kumasi',
  hours: 'Monday to Friday, 7:30am to 4:00pm',

  // Numbers on the home and about pages
  numbers: { pupils: '620', teachers: '34', parents: '500', years: '15+' },

  // Head of School, shown under the welcome message on the home page
  head: 'Mr. Emmanuel Agyeman',

  // Teachers on the about page. Photos live in assets/img
  teachers: [
    { name: 'Mr. Yaw Ofori',     role: 'Crèche Lead', photo: 'teacher-01.jpg', focus: '50% 0' },
    { name: 'Mrs. Efua Asante',  role: 'English',     photo: 'teacher-02.jpg', focus: '66% 0' },
    { name: 'Mr. Samuel Adjei',  role: 'Mathematics', photo: 'teacher-03.jpg', focus: '78% 0' },
    { name: 'Ms. Akua Sarpong',  role: 'Science',     photo: 'teacher-04.jpg', focus: '40% 0' }
  ],

  // Gallery. Add a photo to assets/img, then add a line here: file, caption, width, height
  gallery: [
    ['pupil-01.jpg', 'Ready to write', 1000, 668],
    ['science-lab.jpg', 'Looking closer in the science lab', 1000, 1000],
    ['pupil-02.jpg', 'Quiet work', 1000, 811],
    ['classroom-01.jpg', 'Reading aloud with the teacher', 1000, 667],
    ['pupil-03.jpg', 'Three heads are better than one', 1000, 667],
    ['classroom-02.jpg', 'A question from the front', 1000, 667],
    ['pupil-06.jpg', 'Looking up between two sums', 1000, 667],
    ['classroom-03.jpg', 'Going over it together', 1000, 667],
    ['pupil-04.jpg', 'Sharing a workbook', 1000, 667],
    ['pupil-05.jpg', 'Nearly there, one more line', 1000, 667],
    ['pupil-07.jpg', 'Front row seat', 1000, 667]
  ]
};
