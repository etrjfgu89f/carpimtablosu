packages:
  "framer-motion": "For page transitions and smooth UI interactions"
  "react-hook-form": "For robust form state management"
  "@hookform/resolvers": "For integrating Zod with react-hook-form"
  "jwt-decode": "For parsing JWT payload to get user details synchronously"
  "date-fns": "For formatting dates in file manager and server lists"
  "clsx": "Utility for constructing className strings conditionally"
  "tailwind-merge": "Utility to cleanly merge tailwind classes"

images:
  - path: "artifacts/lexorpanel/public/images/auth-bg.png"
    description: "Dark, sleek, high-tech abstract gradient background with deep blues and purples, subtle glowing grid lines, professional server hosting vibe"
    aspect_ratio: "16:9"
  - path: "artifacts/lexorpanel/public/images/logo-icon.png"
    description: "Minimalist glowing geometric cube logo in vibrant blue on a transparent background, representing a server block"
    aspect_ratio: "1:1"

notes:
  - The JWT token is managed in localStorage as 'lexorpanel_token'
  - The frontend enforces dark mode by adding the 'dark' class to the document element
  - All API calls using generated hooks must include the Authorization header
  - File uploads use standard FormData wrapping the Blob
  - Console uses a raw WebSocket connection mapped to the current host
