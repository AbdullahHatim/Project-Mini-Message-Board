# Project Review: Mini Message Board

This review evaluates the implementation of the Mini Message Board project based on the requirements from [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-mini-message-board).

## 1. Set up a basic Express app
- **Score**: 10/10
- **Reason**: The project correctly initializes an Express application in [`app.js`](app.js:1), sets up EJS as the view engine ([`app.js`](app.js:11)), and uses standard middleware like `express.static` ([`app.js`](app.js:8)).

## 2. Routes for Index ("/") and New Message ("/new")
- **Score**: 10/10
- **Reason**: Both routes are clearly defined in [`routers/indexRouter.js`](routers/indexRouter.js:6) and [`routers/indexRouter.js`](routers/indexRouter.js:7), following a clean separation of concerns by delegating to a controller.

## 3. Messages Array
- **Score**: 10/10
- **Reason**: A sample messages array is implemented in [`models/messages.model.js`](models/messages.model.js:1) with the required fields: `text`, `user`, and `added`.

## 4. Display Messages in Index Template
- **Score**: 10/10
- **Reason**: The [`views/index.ejs`](views/index.ejs:2) template correctly loops through the messages and displays them. It uses a partial [`views/messages/message.ejs`](views/messages/message.ejs:1) to render individual message details.

## 5. New Message Form
- **Score**: 10/10
- **Reason**: A dedicated form view exists in [`views/form.ejs`](views/form.ejs:1) with the correct `method="POST"` and `action="/new"` attributes as required.

## 6. Handle POST Request for New Message
- **Score**: 10/10
- **Reason**: The POST route is defined in [`routers/indexRouter.js`](routers/indexRouter.js:8) and handled by `createMessage` in [`controllers/messageController.js`](controllers/messageController.js:14).

## 7. Use `express.urlencoded()` Middleware
- **Score**: 10/10
- **Reason**: The middleware is correctly applied in [`app.js`](app.js:7), enabling access to `req.body`.

## 8. Push Form Data to Messages Array
- **Score**: 10/10
- **Reason**: The implementation in [`models/messages.model.js`](models/messages.model.js:25) correctly pushes new message objects into the array with a generated ID and timestamp.

## 9. Redirect to Index After POST
- **Score**: 10/10
- **Reason**: [`controllers/messageController.js`](controllers/messageController.js:17) uses `res.redirect('/')` to send the user back to the home page after submission.

## 10. Link to New Message Form
- **Score**: 10/10
- **Reason**: A link to the `/new` route is present at the bottom of [`views/index.ejs`](views/index.ejs:5).

## 11. Message Details Page ("Open" Button)
- **Score**: 10/10
- **Reason**: The project goes beyond the basic requirements by implementing a full details view. Each message has an "open" link ([`views/messages/message.ejs`](views/messages/message.ejs:11)) leading to a dynamic route ([`routers/indexRouter.js`](routers/indexRouter.js:9)) that displays specific message information.

## Overall Implementation Quality
- **Architecture**: Excellent use of the MVC (Model-View-Controller) pattern, even for a small project.
- **Code Cleanliness**: High. Logic is separated into appropriate files (routers, controllers, models, functions).
- **Bonus**: The use of a custom `dateFormatter` utility ([`functions/dateFormatter.js`](functions/dateFormatter.js:1)) improves the UI presentation.

**Final Grade: 10/10**