# Travlr Getaways - Full-Stack Project

## Architecture

### Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).

The Travlr Getaways project used multiple approaches to frontend development. The Express portion of the application used HTML templates to generate and serve webpages from the backend. This approach was useful for the customer-facing portion of the application because the server could provide the requested page and data directly.

JavaScript was used to add interactivity and functionality to the application. Rather than relying entirely on static HTML, JavaScript allowed the application to respond to user actions and communicate with the backend.

The administrator portion of the application was developed as a single-page application (SPA) using Angular. Instead of loading an entirely new webpage for every action, the SPA communicates with the backend through API requests. This allows it to retrieve data and update the interface dynamically without requiring a full page reload.

The SPA approach was especially useful for the administrative interface because administrators frequently need to view, add, update, and delete travel information. Angular components made it easier to organize these different functions and create a more responsive user experience.

### Why did the backend use a NoSQL database instead of a relational database?

The Travlr application used MongoDB, a NoSQL database, because its document-oriented structure works well with the type of information stored by the application.

MongoDB stores data in documents that use a JSON-like structure. This makes it convenient to work with data from a JavaScript-based application using the MEAN stack. It also provides flexibility when the structure of the data needs to change.

A relational database would organize information into tables with predefined schemas and relationships. While that approach is useful for many applications, MongoDB was a good fit for Travlr because the application could work directly with document-based data and did not require the same level of relational structure.

---

# Functionality

### How is JSON different from JavaScript, and how does JSON tie the frontend and backend together?

JSON and JavaScript serve different purposes. JavaScript is a programming language used to create application logic and functionality, while JSON is a data-interchange format used to represent and transfer information.

In the Travlr application, JSON was used to send data between the frontend and backend through the RESTful API. For example, when the Angular administrator application requested information from the backend, the server could return the requested travel data in JSON format.

The frontend could then use that JSON data to populate the appropriate Angular components. Similarly, when an administrator submitted new or updated information, the frontend could send the data to the backend as JSON.

This allowed the different layers of the application to communicate without being tightly coupled to one another.

### How did you refactor the code to improve functionality and efficiency?

The application was separated into different layers and components rather than placing all of the functionality into a single file or section of code.

On the backend, routes were separated from controllers and models. Routes determine which endpoint receives a request, controllers handle the application's logic, and models provide the structure used to interact with the MongoDB database.

The frontend was also divided into reusable Angular components. This made it possible to isolate different pieces of functionality and reuse components instead of duplicating code.

This structure improved maintainability because changes to one portion of the application could be made without unnecessarily affecting other portions. It also made the application easier to understand and expand.

### What are the benefits of reusable components?

Reusable components reduce duplicate code and make an application easier to maintain. Instead of creating separate versions of the same functionality, a component can be created once and reused wherever it is needed.

Angular components were particularly useful for the administrator SPA because different views could be broken into smaller pieces of functionality. This also improved consistency because the same component behaves the same way wherever it is used.

---

# Testing

### How did you test the functionality of the application?

The RESTful API was tested using the different HTTP methods supported by the application, including `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`.

`GET` requests were used to retrieve information from the database, while `POST` requests were used to create new records. `PUT` and `PATCH` were used for updating information, and `DELETE` was used to remove records.

Testing these endpoints helped verify that information was being correctly transferred between the frontend, backend, and database.

Authentication and authorization were also tested to ensure that protected administrative functionality could not be accessed by unauthorized users. Requests that did not contain the appropriate authentication information were rejected.

Testing the API independently from the frontend was useful because it allowed problems with the backend functionality to be identified before relying on the Angular interface.

---

# Reflection

### What did you learn from completing this project?

The Travlr project gave me experience working with a complete full-stack application rather than focusing on only one part of development. I worked with the frontend, backend, API, database, authentication, and application architecture.

One of the most important things I learned was how the different layers of a full-stack application communicate with each other. The Angular frontend communicates with the Express/Node.js backend through RESTful API requests, while the backend communicates with MongoDB through Mongoose.

I also gained a better understanding of how important application architecture is. Separating routes, controllers, models, and frontend components makes the application easier to maintain and troubleshoot.

The project also strengthened my understanding of APIs and CRUD operations. I learned how requests move through the application, how data is processed by the backend, and how changes are ultimately stored in the database.

Overall, this project improved my ability to work with full-stack applications and gave me experience with technologies that are relevant to modern web development, including **JavaScript, Angular, Node.js, Express, MongoDB, Mongoose, REST APIs, and authentication**.
