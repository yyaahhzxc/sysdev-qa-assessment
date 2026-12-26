import { Bug } from '../types/assessment';

export const BUGS_DATA: Bug[] = [
  // --- Tab 1: SysDEV Website ---
  {
    id: 1,
    title: 'Calendar Link Redirects to LinkedIn',
    siteId: 'org',
    category: 'Validation / State',
    description: 'The "View Full Calendar" link in the Featured Workshops section opens linkedin.com instead of an events calendar.',
    stepsToReproduce: [
      'Scroll to the "Featured Workshops" section.',
      'Click "View Full Calendar" in the section header.',
      'Check the URL opened in the new tab.'
    ],
    expectedOutput: 'The link opens the organization events calendar.',
    actualOutput: 'The link opens www.linkedin.com.',
    screenshotPng: '/assets/bug-screenshots/org-calendar-link.png',
    points: 100
  },
  {
    id: 2,
    title: 'Mobile Menu Button Overlaps Search Input',
    siteId: 'org',
    category: 'Layout / CSS',
    description: 'In Mobile viewport mode, the hamburger menu button is positioned on top of the search bar, blocking part of the input.',
    stepsToReproduce: [
      'Switch the viewport to Mobile.',
      'Look at the right side of the navigation header.',
      'Check where the menu button sits relative to the search box.'
    ],
    expectedOutput: 'The search bar and menu button sit side by side or wrap cleanly with no overlap.',
    actualOutput: 'The menu button overlaps the search input field.',
    screenshotPng: '/assets/bug-screenshots/org-mobile-drawer-occlusion.png',
    points: 100
  },
  {
    id: 3,
    title: 'Clipped Workshop Card Title',
    siteId: 'org',
    category: 'Layout / CSS',
    description: 'The second workshop card wraps its multi-line title in a fixed-height container with overflow hidden, cutting off the lower lines.',
    stepsToReproduce: [
      'Scroll to the "Featured Workshops" section.',
      'Find the card titled "SAMAHAN SysDEV Advanced AI & Software Engineering Bootcamp 2026".',
      'Inspect the title text inside the card.'
    ],
    expectedOutput: 'The container expands to show the full title or truncates cleanly with an ellipsis.',
    actualOutput: 'The bottom lines of the title are clipped off.',
    screenshotPng: '/assets/bug-screenshots/org-clipped-title.png',
    points: 100
  },
  {
    id: 4,
    title: 'Officer Card Overlaps Adjacent Column',
    siteId: 'org',
    category: 'Layout / CSS',
    description: 'In the Executive Board grid, the third officer card (Gabriel Lim) has a hardcoded width and negative margin that spills over the fourth card.',
    stepsToReproduce: [
      'Scroll to the "Executive Board" section on Desktop or Tablet view.',
      'Check the alignment of the four officer profile cards.',
      'Look at the boundary between the third and fourth cards.'
    ],
    expectedOutput: 'Each officer card stays inside its grid column with even spacing.',
    actualOutput: 'The third card extends into and covers part of the fourth card.',
    screenshotPng: '/assets/bug-screenshots/org-offgrid-officer.png',
    points: 100
  },
  {
    id: 5,
    title: 'Newsletter Accepts Non-AdDU Email',
    siteId: 'org',
    category: 'Validation / State',
    description: 'The footer newsletter form asks for an @addu.edu.ph email address but accepts personal domains such as @gmail.com.',
    stepsToReproduce: [
      'Scroll to the footer newsletter form.',
      'Enter a non-institutional email (for example, user@gmail.com).',
      'Click Subscribe.'
    ],
    expectedOutput: 'The form rejects emails that do not end with @addu.edu.ph.',
    actualOutput: 'The form displays "Subscribed successfully!" for any valid email format.',
    screenshotPng: '/assets/bug-screenshots/org-newsletter-email.png',
    points: 100
  },
  {
    id: 6,
    title: 'Stretched Hero Community Photo',
    siteId: 'org',
    category: 'Layout / CSS',
    description: 'The hero image uses a fixed height without object-fit: cover, stretching and distorting the photo proportions.',
    stepsToReproduce: [
      'Open Tab 1 and look at the hero image on the right side (or below the text on Mobile).',
      'Observe the proportions of the photo.'
    ],
    expectedOutput: 'The image preserves its aspect ratio using object-fit: cover.',
    actualOutput: 'The photo is stretched out of proportion.',
    screenshotPng: '/assets/bug-screenshots/org-distorted-aspect.png',
    points: 100
  },

  // --- Tab 2: SysDEV Merch Site ---
  {
    id: 7,
    title: 'Cart Quantity Allows Negative Values',
    siteId: 'merch',
    category: 'Logic / Calculation',
    description: 'The Varsity Jacket quantity decrement button has no zero floor, allowing negative quantities that subtract from the subtotal.',
    stepsToReproduce: [
      'Open Tab 2 (SysDEV Merch Site).',
      'Click the "-" button on the Varsity Jacket quantity control at 0.',
      'Check the quantity and order subtotal.'
    ],
    expectedOutput: 'Quantity stops at 0 and cannot become negative.',
    actualOutput: 'Quantity drops to -1, -2, etc., and reduces the subtotal.',
    screenshotPng: '/assets/bug-screenshots/merch-negative-quantity.png',
    points: 100
  },
  {
    id: 8,
    title: 'Promo Code SYSDEV50 Adds ₱50 Instead of Deducting',
    siteId: 'merch',
    category: 'Logic / Calculation',
    description: 'Applying voucher code SYSDEV50 (advertised as ₱50 off) adds ₱50.00 to the grand total instead of subtracting it.',
    stepsToReproduce: [
      'Add any item to the cart.',
      'Enter "SYSDEV50" in the voucher field and click Apply.',
      'Check the voucher line item and grand total.'
    ],
    expectedOutput: 'The voucher deducts ₱50.00 from the total.',
    actualOutput: 'The voucher adds +₱50.00 to the total.',
    screenshotPng: '/assets/bug-screenshots/merch-promo-invert.png',
    points: 100
  },
  {
    id: 9,
    title: 'Wrong Product Image for Lanyard',
    siteId: 'merch',
    category: 'Layout / CSS',
    description: 'The Woven Lanyard and ID Holder card displays a photo of a leather wallet instead of a lanyard.',
    stepsToReproduce: [
      'Open Tab 2 and locate the "SAMAHAN SysDEV Woven Lanyard & ID Holder" card.',
      'Inspect its product thumbnail.'
    ],
    expectedOutput: 'The thumbnail shows a lanyard.',
    actualOutput: 'The thumbnail shows a wallet.',
    screenshotPng: '/assets/bug-screenshots/merch-lanyard-image.png',
    points: 100
  },
  {
    id: 10,
    title: 'Free Shipping Threshold Not Applied',
    siteId: 'merch',
    category: 'Logic / Calculation',
    description: 'The store banner promises free Davao City delivery on orders over ₱1,500, but the ₱150.00 delivery fee stays applied above that amount.',
    stepsToReproduce: [
      'Read the top banner stating free Davao City delivery on orders over ₱1,500.',
      'Add items totaling more than ₱1,500 (for example, 2 Varsity Jackets = ₱2,400).',
      'Check the Delivery Fee row in the order summary.'
    ],
    expectedOutput: 'Delivery fee waives to ₱0.00 when the subtotal exceeds ₱1,500.00.',
    actualOutput: 'The ₱150.00 delivery fee is still charged.',
    screenshotPng: '/assets/bug-screenshots/merch-shipping-defiance.png',
    points: 100
  },
  {
    id: 11,
    title: 'Embroidery Option Price Extra-Zero Error',
    siteId: 'merch',
    category: 'Logic / Calculation',
    description: 'Selecting "Custom Embroidered Name (+₱100.00)" on the ₱1,200.00 Varsity Jacket changes its unit price to ₱12,000.00 instead of ₱1,300.00.',
    stepsToReproduce: [
      'Open the customization dropdown on the Varsity Jacket card.',
      'Select "Custom Embroidered Name (+₱100.00)".',
      'Check the displayed unit price.'
    ],
    expectedOutput: 'The unit price updates to ₱1,300.00.',
    actualOutput: 'The unit price jumps to ₱12,000.00.',
    screenshotPng: '/assets/bug-screenshots/merch-price-extra-zero.png',
    points: 100
  },
  {
    id: 12,
    title: 'Cart Badge Jumps by +3 on Lanyard Add',
    siteId: 'merch',
    category: 'Logic / Calculation',
    description: 'Clicking "Add to Cart" once on the Woven Lanyard increases the header cart badge count by 3 instead of 1.',
    stepsToReproduce: [
      'Note the current cart badge count in the merch navbar.',
      'Click "Add to Cart" once on the Woven Lanyard.',
      'Compare the navbar badge count with the actual item quantity in the order summary.'
    ],
    expectedOutput: 'The badge increments by +1.',
    actualOutput: 'The badge increments by +3.',
    screenshotPng: '/assets/bug-screenshots/merch-cart-badge-desync.png',
    points: 100
  },

  // --- Tab 3: SysDEV GA Registration ---
  {
    id: 13,
    title: 'Non-Developer Filter Includes Developer Roles',
    siteId: 'assembly',
    category: 'Logic / Calculation',
    description: 'When "Non-Developer Role" is selected, the Specific Role dropdown still lists Developer roles alongside Non-Developer roles.',
    stepsToReproduce: [
      'Open Tab 3 (SysDEV GA Registration).',
      'Set Member Role to "Non-Developer Role".',
      'Open the Specific Role dropdown.'
    ],
    expectedOutput: 'Only Non-Developer roles appear in the dropdown.',
    actualOutput: 'Developer roles (such as Frontend Developer) appear alongside Non-Developer roles.',
    screenshotPng: '/assets/bug-screenshots/ga-role-filter.png',
    points: 100
  },
  {
    id: 14,
    title: 'Student ID Accepts Invalid Format',
    siteId: 'assembly',
    category: 'Validation / State',
    description: 'The Student ID field requires exactly 6 digits, but clicking Check accepts letters, symbols, or wrong digit counts as valid.',
    stepsToReproduce: [
      'Type a non-6-digit value into Student ID (for example, "ABCDEF" or "1234").',
      'Click the Check button beside the input.',
      'Look at the validation message below the field.'
    ],
    expectedOutput: 'The field rejects anything that does not match 6 numeric digits.',
    actualOutput: 'The field displays "Valid format accepted!" for any input.',
    screenshotPng: '/assets/bug-screenshots/ga-student-id-format.png',
    points: 100
  },
  {
    id: 15,
    title: 'Mobile Header Tag Row Overflows',
    siteId: 'assembly',
    category: 'Layout / CSS',
    description: 'In Mobile viewport mode, the header badge and location row disables wrapping, causing "Finster Auditorium, AdDU" to overflow horizontally.',
    stepsToReproduce: [
      'Switch the viewport to Mobile on Tab 3.',
      'Inspect the top dark header containing "Annual Student Gathering" and "Finster Auditorium, AdDU".'
    ],
    expectedOutput: 'The badge and location wrap neatly inside the container width.',
    actualOutput: 'The row stays on one line and overflows past the viewport edge.',
    screenshotPng: '/assets/bug-screenshots/ga-mobile-header.png',
    points: 100
  },
  {
    id: 16,
    title: 'Form Submits Without Required Consent',
    siteId: 'assembly',
    category: 'Validation / State',
    description: 'The required consent checkbox can be left unchecked and the form still submits with a confirmation message.',
    stepsToReproduce: [
      'Fill in the required inputs on Tab 3.',
      'Leave the required consent checkbox unchecked.',
      'Click "Submit Assembly Registration".'
    ],
    expectedOutput: 'Submission is blocked until the consent checkbox is checked.',
    actualOutput: 'A green confirmation banner appears and submits the form.',
    screenshotPng: '/assets/bug-screenshots/ga-consent-bypass.png',
    points: 100
  },
  {
    id: 17,
    title: 'Emails Match Indicator Ignores Mismatch',
    siteId: 'assembly',
    category: 'Validation / State',
    description: 'The confirmation email field displays a green "Emails match!" label after blur whenever both inputs contain text, even if they are different.',
    stepsToReproduce: [
      'Enter an email in "AdDU Institutional Email".',
      'Enter a different email in "Confirm AdDU Institutional Email".',
      'Click outside the confirmation field.'
    ],
    expectedOutput: 'The indicator warns when the two emails do not match.',
    actualOutput: 'It displays "Emails match!" unconditionally.',
    screenshotPng: '/assets/bug-screenshots/ga-email-mismatch.png',
    points: 100
  },
  {
    id: 18,
    title: 'Dropdown Chevron Missing Right Padding',
    siteId: 'assembly',
    category: 'Layout / CSS',
    description: 'The select dropdowns position their chevron icon flush against the right border with no horizontal spacing.',
    stepsToReproduce: [
      'Check the Year Level, Member Role, or Specific Role dropdown on Tab 3.',
      'Look at the right edge where the chevron arrow sits.'
    ],
    expectedOutput: 'The chevron has comfortable padding inside the right border.',
    actualOutput: 'The chevron touches the right edge of the dropdown.',
    screenshotPng: '/assets/bug-screenshots/ga-dropdown-chevron.png',
    points: 100
  },
];
