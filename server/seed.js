const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const Admin = require('./models/Admin');
const College = require('./models/College');
const Review = require('./models/Review');
const Notice = require('./models/Notice');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const colleges = [
  {
    name: 'All India Institute of Medical Sciences, New Delhi',
    country: 'India', state: 'Delhi', city: 'New Delhi', stream: 'Medical', course: 'MBBS', collegeType: 'Government',
    tuitionFee: 7000, hostelFee: 25000, totalPackageCost: 100000, countryRank: 1, intakeMonth: 'August',
    cutoffRank: 55, cutoffExam: 'NEET UG', cutoffScore: '720-705 (General, recent closing range)', seatMatrix: '125 MBBS seats',
    mediumOfInstruction: 'English', isNmcRecognized: true, isWhoApproved: true,
    accreditationTags: ['NMC', 'WHO listed', 'NAAC A++'],
    officialWebsiteUrl: 'https://www.aiims.edu', officialPortalUrl: 'https://www.aiimsexams.ac.in',
    description: 'India\'s premier public medical institute. Fees shown are the approximate academic and residential charges; admission is through NEET UG and MCC counselling.',
  },
  {
    name: 'King George\'s Medical University',
    country: 'India', state: 'Uttar Pradesh', city: 'Lucknow', stream: 'Medical', course: 'MBBS', collegeType: 'Government',
    tuitionFee: 540000, hostelFee: 120000, totalPackageCost: 660000, countryRank: 8, intakeMonth: 'August',
    cutoffRank: 2500, cutoffExam: 'NEET UG', cutoffScore: '690-665 (General, recent state closing range)', seatMatrix: '250 MBBS seats',
    mediumOfInstruction: 'English', isNmcRecognized: true, isWhoApproved: true,
    accreditationTags: ['NMC', 'NAAC A+'],
    officialWebsiteUrl: 'https://www.kgmu.org', officialPortalUrl: 'https://upneet.gov.in',
    description: 'Historic government medical university in Uttar Pradesh with teaching hospitals and state counselling access.',
  },
  {
    name: 'Kasturba Medical College, Manipal',
    country: 'India', state: 'Karnataka', city: 'Manipal', stream: 'Medical', course: 'MBBS', collegeType: 'Private',
    tuitionFee: 7160000, hostelFee: 900000, totalPackageCost: 8060000, countryRank: 12, intakeMonth: 'September',
    cutoffRank: 85000, cutoffExam: 'NEET UG', cutoffScore: '650-590 (Management quota indicative range)', seatMatrix: '250 MBBS seats',
    mediumOfInstruction: 'English', isNmcRecognized: true, isWhoApproved: true,
    accreditationTags: ['NMC', 'NAAC A++', 'WDOMS listed'],
    officialWebsiteUrl: 'https://manipal.edu/kmc-manipal.html', officialPortalUrl: 'https://counseling.manipal.edu',
    description: 'Deemed-university medical college with a large teaching hospital network. Fees vary by quota and should be confirmed with the official counselling portal.',
  },
  {
    name: 'Christian Medical College, Vellore',
    country: 'India', state: 'Tamil Nadu', city: 'Vellore', stream: 'Medical', course: 'MBBS', collegeType: 'Private',
    tuitionFee: 150000, hostelFee: 300000, totalPackageCost: 450000, countryRank: 2, intakeMonth: 'August',
    cutoffRank: 150, cutoffExam: 'NEET UG', cutoffScore: '715-695 (General, recent closing range)', seatMatrix: '100 MBBS seats',
    mediumOfInstruction: 'English', isNmcRecognized: true, isWhoApproved: true,
    accreditationTags: ['NMC', 'NAAC A++', 'NIRF ranked'],
    officialWebsiteUrl: 'https://www.cmch-vellore.edu', officialPortalUrl: 'https://neet.nta.nic.in',
    description: 'Mission-driven medical institution known for clinical training. Admission requires NEET UG and follows the official national counselling process.',
  },
  {
    name: 'Indian Institute of Technology Bombay',
    country: 'India', state: 'Maharashtra', city: 'Mumbai', stream: 'Engineering', course: 'B.Tech Computer Science and Engineering', collegeType: 'Government',
    tuitionFee: 1040000, hostelFee: 320000, totalPackageCost: 1360000, countryRank: 1, intakeMonth: 'July',
    cutoffRank: 68, cutoffExam: 'JEE Advanced', cutoffScore: 'AIR 1-68 (CSE indicative closing rank)', seatMatrix: '110 CSE seats',
    mediumOfInstruction: 'English', isNmcRecognized: false, isWhoApproved: false,
    accreditationTags: ['AICTE', 'NAAC A++', 'NIRF #1 Engineering'],
    officialWebsiteUrl: 'https://www.iitb.ac.in', officialPortalUrl: 'https://josaa.nic.in',
    description: 'Leading public engineering institute. Total cost is an indicative four-year academic and hostel estimate and varies by category.',
  },
  {
    name: 'Indian Institute of Technology Delhi',
    country: 'India', state: 'Delhi', city: 'New Delhi', stream: 'Engineering', course: 'B.Tech Computer Science and Engineering', collegeType: 'Government',
    tuitionFee: 1000000, hostelFee: 300000, totalPackageCost: 1300000, countryRank: 2, intakeMonth: 'July',
    cutoffRank: 125, cutoffExam: 'JEE Advanced', cutoffScore: 'AIR 1-125 (CSE indicative closing rank)', seatMatrix: '99 CSE seats',
    mediumOfInstruction: 'English', isNmcRecognized: false, isWhoApproved: false,
    accreditationTags: ['AICTE', 'NAAC A++', 'NIRF ranked'],
    officialWebsiteUrl: 'https://home.iitd.ac.in', officialPortalUrl: 'https://josaa.nic.in',
    description: 'Public technology institute in the national capital with competitive JEE Advanced admissions and institute-level academic support.',
  },
  {
    name: 'Birla Institute of Technology and Science, Pilani',
    country: 'India', state: 'Rajasthan', city: 'Pilani', stream: 'Engineering', course: 'B.E. Computer Science', collegeType: 'Private',
    tuitionFee: 2000000, hostelFee: 650000, totalPackageCost: 2650000, countryRank: 3, intakeMonth: 'August',
    cutoffRank: 350, cutoffExam: 'BITSAT', cutoffScore: '330-380 / 390 (indicative CSE range)', seatMatrix: '150 CSE seats',
    mediumOfInstruction: 'English', isNmcRecognized: false, isWhoApproved: false,
    accreditationTags: ['NAAC A', 'NIRF ranked'],
    officialWebsiteUrl: 'https://www.bits-pilani.ac.in', officialPortalUrl: 'https://www.bitsadmission.com',
    description: 'Private deemed university with a strong engineering and research ecosystem. BITSAT cutoffs and fees are updated by campus and year.',
  },
  {
    name: 'Vellore Institute of Technology',
    country: 'India', state: 'Tamil Nadu', city: 'Vellore', stream: 'Engineering', course: 'B.Tech Computer Science and Engineering', collegeType: 'Private',
    tuitionFee: 780000, hostelFee: 500000, totalPackageCost: 1280000, countryRank: 11, intakeMonth: 'July',
    cutoffRank: 15000, cutoffExam: 'VITEEE', cutoffScore: 'Indicative rank 1-15,000 for popular CSE branches', seatMatrix: '660 CSE seats across categories',
    mediumOfInstruction: 'English', isNmcRecognized: false, isWhoApproved: false,
    accreditationTags: ['NAAC A++', 'NIRF ranked'],
    officialWebsiteUrl: 'https://vit.ac.in', officialPortalUrl: 'https://viteee.vit.ac.in',
    description: 'Multi-campus private university with admission through VITEEE for its flagship undergraduate engineering programmes.',
  },
  {
    name: 'Indian Institute of Management Ahmedabad',
    country: 'India', state: 'Gujarat', city: 'Ahmedabad', stream: 'Management', course: 'MBA / PGP', collegeType: 'Government',
    tuitionFee: 2600000, hostelFee: 300000, totalPackageCost: 2900000, countryRank: 1, intakeMonth: 'June',
    cutoffRank: 1, cutoffExam: 'CAT', cutoffScore: '80-99 percentile by category and profile', seatMatrix: '455 PGP seats',
    mediumOfInstruction: 'English', isNmcRecognized: false, isWhoApproved: false,
    accreditationTags: ['AACSB', 'EQUIS', 'NIRF #1 Management'],
    officialWebsiteUrl: 'https://www.iima.ac.in', officialPortalUrl: 'https://iimcat.ac.in',
    description: 'India\'s leading management institute. Shortlisting uses CAT percentile, academic profile, work experience, and the institute\'s selection process.',
  },
  {
    name: 'Indian Institute of Management Bangalore',
    country: 'India', state: 'Karnataka', city: 'Bengaluru', stream: 'Management', course: 'MBA / PGP', collegeType: 'Government',
    tuitionFee: 2600000, hostelFee: 340000, totalPackageCost: 2940000, countryRank: 2, intakeMonth: 'June',
    cutoffRank: 1, cutoffExam: 'CAT', cutoffScore: '85-99 percentile by category and profile', seatMatrix: '531 PGP seats',
    mediumOfInstruction: 'English', isNmcRecognized: false, isWhoApproved: false,
    accreditationTags: ['AACSB', 'EQUIS', 'NIRF ranked'],
    officialWebsiteUrl: 'https://www.iimb.ac.in', officialPortalUrl: 'https://iimcat.ac.in',
    description: 'Top public management institute with a competitive CAT-based selection process and a two-year residential PGP.',
  },
  {
    name: 'Kazan Federal University, Institute of Fundamental Medicine and Biology',
    country: 'Russia', state: 'Tatarstan', city: 'Kazan', stream: 'Medical', course: 'General Medicine', collegeType: 'Government',
    tuitionFee: 1920000, hostelFee: 420000, totalPackageCost: 3000000, countryRank: 240, intakeMonth: 'September',
    cutoffRank: 0, cutoffExam: 'NEET UG', cutoffScore: 'NEET qualification required; university eligibility review', seatMatrix: 'International seats vary by year',
    mediumOfInstruction: 'English', isNmcRecognized: true, isWhoApproved: true,
    accreditationTags: ['NMC eligible pathway', 'WDOMS listed'],
    officialWebsiteUrl: 'https://eng.kpfu.ru', officialPortalUrl: 'https://admissions.kpfu.ru',
    description: 'Russian public university pathway for Indian students. Tuition is an indicative six-year estimate; verify current NMC rules and university recognition before admission.',
  },
  {
    name: 'Tbilisi State Medical University',
    country: 'Georgia', state: 'Tbilisi', city: 'Tbilisi', stream: 'Medical', course: 'Medical Doctor (MD)', collegeType: 'Government',
    tuitionFee: 3360000, hostelFee: 540000, totalPackageCost: 4200000, countryRank: 420, intakeMonth: 'October',
    cutoffRank: 0, cutoffExam: 'NEET UG', cutoffScore: 'NEET qualification required; interview/document review', seatMatrix: 'International seats vary by year',
    mediumOfInstruction: 'English', isNmcRecognized: true, isWhoApproved: true,
    accreditationTags: ['NMC eligible pathway', 'WDOMS listed'],
    officialWebsiteUrl: 'https://tsmu.edu', officialPortalUrl: 'https://tsmu.edu/en/applicants',
    description: 'Georgia\'s established medical university. Cost reflects an indicative six-year tuition, accommodation, and living estimate in INR.',
  },
];

const reviews = [
  { name: 'Aarav Mehta', university: 'Tbilisi State Medical University', course: 'Medical Doctor (MD)', rating: 5, content: 'The team helped my family compare the full six-year cost and recognition checks before I applied. The process felt transparent from the first call.', photoUrl: '' },
  { name: 'Priya Nair', university: 'Kasturba Medical College, Manipal', course: 'MBBS', rating: 5, content: 'I finally understood the difference between tuition, hostel, and counselling fees. The shortlist matched both my NEET score and our budget.', photoUrl: '' },
  { name: 'Kabir Singh', university: 'Indian Institute of Technology Bombay', course: 'B.Tech Computer Science and Engineering', rating: 5, content: 'The counselling plan made JoSAA choice filling much less overwhelming. I had a clear order of preferences before the deadline.', photoUrl: '' },
  { name: 'Ishita Verma', university: 'Indian Institute of Management Ahmedabad', course: 'MBA / PGP', rating: 4, content: 'The CAT profile discussion was practical and honest. I knew which parts of my application needed work and which schools were realistic.', photoUrl: '' },
  { name: 'Arjun Rao', university: 'Kazan Federal University', course: 'General Medicine', rating: 5, content: 'They explained the visa documents, university portal, and NMC-related checks without promising shortcuts. That gave us confidence to proceed.', photoUrl: '' },
].map((review) => ({ ...review, isApproved: true }));

const notices = [
  { title: 'NEET UG counselling checklist for the next registration window', slug: 'neet-ug-counselling-checklist-next-registration-window', category: 'Exams', summary: 'Keep your scorecard, identity proof, category certificate, and choice preferences ready before registration opens.', content: 'Students preparing for NEET UG counselling should verify their scorecard, identity proof, category or EWS certificate where applicable, domicile documents, photographs, and fee payment method. Always confirm dates and instructions on the official MCC or state counselling portal before submitting choices.', targetExam: 'NEET UG', tags: ['NEET UG', 'MCC', 'Counselling'], isPublished: true, publishedAt: new Date('2026-08-20') },
  { title: '2026-27 international medical admissions: verify recognition before paying', slug: '2026-27-international-medical-admissions-verify-recognition', category: 'Admissions', summary: 'Compare the official university offer, current recognition status, total fees, and eligibility requirements.', content: 'Before paying an application or seat fee for an international medical programme, verify the institution on its official website and review current regulator guidance. Ask for a written fee schedule, refund policy, accommodation details, course language, clinical training structure, and eligibility requirements.', targetCollege: 'International medical colleges', tags: ['MBBS Abroad', 'Due diligence'], isPublished: true, publishedAt: new Date('2026-08-15') },
  { title: 'Student visa file: document consistency matters', slug: 'student-visa-file-document-consistency-matters', category: 'Visas', summary: 'Make sure your passport, admission letter, financial documents, and application forms tell the same story.', content: 'Visa applications are stronger when the information across the passport, admission letter, financial evidence, academic records, and online forms is consistent. Keep translated documents and proof of funds organized, and use the official government visa portal for current requirements and appointment instructions.', targetExam: '', tags: ['Visa', 'Documents'], isPublished: true, publishedAt: new Date('2026-08-10') },
  { title: 'How to compare college offers without missing the real cost', slug: 'compare-college-offers-real-cost', category: 'General', summary: 'Use a full-course view that includes tuition, accommodation, insurance, travel, and likely annual increases.', content: 'A lower tuition number does not always mean a lower total cost. Compare the complete course estimate, including tuition, hostel or rent, mess, insurance, visa, travel, deposits, books, and reasonable annual increases. Keep the official fee schedule with your records and ask what is refundable before making a payment.', targetCollege: 'All shortlisted colleges', tags: ['Budget', 'College Finder'], isPublished: true, publishedAt: new Date('2026-08-01') },
];

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not configured in server/.env');

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB Atlas');

  await Promise.all([Admin.deleteMany({}), College.deleteMany({}), Review.deleteMany({}), Notice.deleteMany({})]);

  const admin = await Admin.create({
    name: 'Education Consultancy Superadmin',
    email: 'admin@educationconsultancyforyou.com',
    password: 'Admin@12345',
  });
  const collegesWithDurations = colleges.map((college) => ({
    ...college,
    courseDurationYears: college.stream === 'Medical' ? 6 : college.stream === 'Engineering' ? 4 : 2,
  }));
  const insertedColleges = await College.insertMany(collegesWithDurations);
  const insertedReviews = await Review.insertMany(reviews);
  const insertedNotices = await Notice.insertMany(notices);

  console.log(`Seeded admin: ${admin.email}`);
  console.log(`Seeded colleges: ${insertedColleges.length}`);
  console.log(`Seeded approved reviews: ${insertedReviews.length}`);
  console.log(`Seeded notices: ${insertedNotices.length}`);
}

seed()
  .catch((error) => {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
