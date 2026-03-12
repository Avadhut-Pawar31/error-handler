
# Full Stack Error Handling Assignment

## Backend
- Express server
- Global error middleware (err, req, res, next)
- Consistent error response format

## Frontend
- React with react-toastify
- try/catch API calls
- Toast notifications for errors

## Example Error Flow
Backend -> Error Middleware -> JSON Response
Frontend -> catch block -> Toast Notification

Example response:
{
 "success": false,
 "message": "Title is required"
}
