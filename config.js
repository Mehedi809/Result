// মূল সার্ভারের ঠিকানা (শেষে / দেবেন না)। যেমন: "https://api.example.com"
window.API_BASE = "https://api.harikhalihs.edu.bd";

// ষষ্ঠ শ্রেণি: মেধাক্রম অনুযায়ী শাখা। এর পরের ছাত্ররা Not Selected।
window.CLASS6_SECTIONS = [
  { name: "বকুল", from: 1, to: 55 },
  { name: "গোলাপ", from: 56, to: 110 },
  { name: "হাসনা হেনা", from: 111, to: 165 }
];

// নবম শ্রেণি: প্রতি শাখায় রোল 1 থেকে কতজন Selected। যে শাখার নাম এখানে নেই সেখানে CLASS9_OTHER_SEATS জন।
window.CLASS9_SEATS = { "বিজ্ঞান": 55, "মানবিক": 55 };
window.CLASS9_OTHER_SEATS = 40;
