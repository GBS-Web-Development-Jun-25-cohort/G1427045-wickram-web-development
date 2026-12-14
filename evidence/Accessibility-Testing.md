# London Journey – Accessibility Testing Evidence
## 1. Accessibility Improvements
### Improvement 1: Descriptive Image Alternative Text (Alt Text)
The website uses descriptive alternative text for images. For example, the homepage includes:
- alt="Big Ben in London"
- alt="Tower Bridge in London"

This helps people who use screen readers understand what the images show.

### Improvement 2: Labels on Contact Form
The contact form uses labels connected to the input fields. For example, the name label is connected to the name input using matching for and id attributes.

This helps users, including people using assistive technology, understand what information they need to enter.

## 2. Manual Accessibility Testing

### Keyboard Navigation
I tested the website using the Tab key. The keyboard focus moved through the website navigation links in order:

1. London Journey logo
2. Home
3. Attractions
4. My Favourites
5. About
6. Contact

### Form Labels
I checked the contact form and confirmed that the fields have labels to explain what information is required.

### Colour Contrast
I visually checked the website colours, including the dark green header, white navigation text and hero section. The text appeared clear and readable. I did not carry out a numerical contrast-ratio test.

### Images
I checked the images displayed on the homepage attraction cards. The images were visible and matched the attractions shown. I also checked examples of descriptive alt text in the HTML.

### Reading and Navigation Order
I checked the keyboard navigation order to make sure users can move through the main navigation links in a logical sequence.

## 3. Lighthouse Testing Results
I carried out Lighthouse testing on the homepage using Google Chrome DevTools.

### Final Mobile Results
- Performance: 87
- Accessibility: 91
- Best Practices: 100
- SEO: 100

### Final Desktop Results
- Performance: 99
- Accessibility: 91
- Best Practices: 100
- SEO: 100

Before-and-after Lighthouse screenshots are saved in the evidence folder.

## 4. Conclusion
The accessibility checks helped me review the website's images, contact form, keyboard navigation, colours and page structure. The Lighthouse results also helped me assess the website's overall quality and identify areas for improvement.
 
 