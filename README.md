Size Selector Component
What I did

I created a React component that allows users to select a product size. The component displays five buttons with the available sizes (XS, S, M, L, XL), and only one size can be selected at a time. The XL size is disabled for the user.

How to run the project

To run the project, install the required dependencies and start the development server. Once it is running, open your browser at http://localhost:5173
 to see the component in action.

Project structure

The project is organized with a components folder that contains the SizeSelector component and its corresponding CSS file. The App component is responsible for integrating the SizeSelector, while main and global style files handle application setup and base styling.

Implemented features

The component displays five buttons to select sizes. When a button is clicked, it becomes selected and a message appears saying “Selected size: X”. If no size is selected, the message “Please select a size” is shown. The XL button is disabled and visually differentiated.

A “Clear selection” button appears once a size has been selected, allowing the user to reset the selection. Hover effects were added to the buttons to make it clearer that they are interactive.

Technical decisions

The implementation was kept simple and straightforward. React’s useState hook is used to manage the currently selected size. The component is implemented as a functional component with the logic directly integrated, keeping the code readable and easy to follow.

Styling is handled in a separate CSS file rather than inline styles. This keeps the JSX clean and makes future style changes easier. The CSS is minimal and focused only on what is necessary for the design.

Conditional rendering is used for the clear button so it only appears when a size has been selected, improving the overall user experience.

Time spent

Approximately 35 minutes were spent completing the component, including styles and additional features.