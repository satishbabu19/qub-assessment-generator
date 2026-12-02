// courses.js — Shared QUB course list, IELTS requirements, and deposit deadlines
const COURSE_GROUPS = {
  happ: { label: "HAPP (Arts, Humanities and Social Sciences)" },
  law: { label: "Law (School of Law)" },
  nbe: { label: "NBE (Natural and Built Environment)" },
  qbs: { label: "QBS (Queen's Business School)" },
  eeecs: { label: "EEECS (Electronics, Electrical Engineering and Computer Science)" },
  pharmacy: { label: "Pharmacy (School of Pharmacy)" }
};

const COURSES = [
  // ---- HAPP ----
  { school: "happ", track: "intl", name: "Anthropology MA", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "Conflict Transformation and Social Justice MA", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "Geopolitics MA", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "History MA", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "International Political Economy MSC", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "International Public Policy MSC", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "International Relations MA", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "Philosophy MA", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "Politics MA", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "Public History MA", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "happ", track: "intl", name: "Violence, Terrorism and Security MA", ao: "Danielle", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },

  // ---- Law ----
  { school: "law", track: "intl", name: "Criminology and Criminal Justice LLM", ao: "Joe", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "law", track: "intl", name: "Intellectual Property Law LLM", ao: "Joe", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "law", track: "intl", name: "International Commercial and Business Law LLM", ao: "Elaine", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "law", track: "intl", name: "International Human Rights Law LLM", ao: "Joe", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "law", track: "intl", name: "Law and Technology LLM", ao: "Joe", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },
  { school: "law", track: "intl", name: "Law LLM", ao: "Joe", ielts: "6.0 (5.5)", deposit: "No", deadline: "" },

  // ---- NBE ----
  { school: "nbe", track: "intl", name: "Construction and Project Management with Industrial Internship MSC", ao: "Hannah", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "nbe", track: "intl", name: "Construction and Project Management MSC", ao: "Hannah", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "nbe", track: "gift", name: "Construction and Project Management MSC [GIFT City]", ao: "Hannah", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },

  // ---- QBS ----
  { school: "qbs", track: "intl", name: "Accounting, Finance and Analytics MSC", ao: "Elaine", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Actuarial Science MSC", ao: "Radhika", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "AI in Business MSC", ao: "Michael", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Business Analytics MSC", ao: "Bernie, Radhika, Julie", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Digital Business MSC", ao: "Michael", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Digital Marketing and Analytics MSC", ao: "Grace", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Finance and Trading MSC", ao: "David", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Finance MSCFIN", ao: "Siobán", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Financial Analytics MSC", ao: "David", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Financial Risk Management MSC", ao: "David", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Human Resource Management MSC", ao: "Grace", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "International Business MSC", ao: "Gráinne", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Management MSC", ao: "Fiona", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Marketing MSC", ao: "Bernie, Radhika, Julie", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Master of Business Administration (with Internship) MBA", ao: "Grace", ielts: "6.5 (6.0)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Master of Business Administration MBA", ao: "Grace", ielts: "6.5 (6.0)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "Supply Chain and Analytics MSC", ao: "David", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "intl", name: "TechYeslogy Management MSC", ao: "Siobán", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "gift", name: "Business Analytics MSC [GIFT City]", ao: "Bernie, Radhika, Julie", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "gift", name: "Finance MSCFIN [GIFT City]", ao: "Siobán", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "gift", name: "Financial Analytics MSC [GIFT City]", ao: "David", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "qbs", track: "gift", name: "AI in Business MSC [GIFT City]", ao: "Michael", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },

  // ---- EEECS ----
  { school: "eeecs", track: "intl", name: "Artificial Intelligence MSC", ao: "Joe", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },
  { school: "eeecs", track: "gift", name: "Artificial Intelligence MSC [GIFT City]", ao: "Joe", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" },

  // ---- PHARMACY ----
  { school: "pharmacy", track: "intl", name: "Industrial Pharmaceutics MSC", ao: "Grace", ielts: "6.0 (5.5)", deposit: "Yes", deadline: "31st January 2027" }
];

function populateCourseSelect(selectElement, defaultCourseName = "") {
  if (!selectElement) return;

  const grouped = {};
  Object.keys(COURSE_GROUPS).forEach(schoolKey => {
    grouped[schoolKey] = {
      label: COURSE_GROUPS[schoolKey].label,
      items: []
    };
  });

  COURSES.forEach(course => {
    if (!grouped[course.school]) {
      grouped[course.school] = {
        label: course.school.toUpperCase(),
        items: []
      };
    }
    grouped[course.school].items.push(course);
  });

  let html = "";
  Object.keys(grouped).forEach(schoolKey => {
    const group = grouped[schoolKey];
    if (group.items.length > 0) {
      html += `<optgroup label="${group.label}">`;
      group.items.forEach(course => {
        const selectedAttr = defaultCourseName && course.name === defaultCourseName ? " selected" : "";
        html += `<option value="${course.name}"${selectedAttr}>${course.name}</option>`;
      });
      html += `</optgroup>`;
    }
  });

  selectElement.innerHTML = html;
}

function findCourseByName(courseName) {
  return COURSES.find(c => c.name === courseName) || COURSES[0];
}

// Resolves deposit requirement & deadline using course default + optional form override ("Auto" | "Yes" | "No")
function getCourseDepositInfo(courseObj, depositOverride = "Auto") {
  const defaultRequired = Boolean(courseObj && courseObj.deposit === "Yes");
  const required =
    depositOverride === "Auto"
      ? defaultRequired
      : depositOverride === "Yes";

  const deadline = (courseObj && courseObj.deadline && courseObj.deadline.trim())
    ? courseObj.deadline.trim()
    : "31st January 2027";

  return {
    required,
    defaultRequired,
    deadline,
    label: required ? `Deposit (£1000 by ${deadline})` : ""
  };
}

// Optional helper to update all courses in a school (e.g., setDepositBySchool("qbs", "Yes", "31st January 2027"))
function setDepositBySchool(school, depositValue, deadlineValue = null) {
  COURSES.forEach(course => {
    if (course.school === school) {
      course.deposit = depositValue;
      if (deadlineValue !== null) {
        course.deadline = deadlineValue;
      }
    }
  });
}

// Optional helper to update all courses in a track (e.g., setDepositByTrack("gift", "Yes", "31st January 2027"))
function setDepositByTrack(track, depositValue, deadlineValue = null) {
  COURSES.forEach(course => {
    if (course.track === track) {
      course.deposit = depositValue;
      if (deadlineValue !== null) {
        course.deadline = deadlineValue;
      }
    }
  });
}
