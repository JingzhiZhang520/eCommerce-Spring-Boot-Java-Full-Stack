// import React from 'react';
// import { useSelector } from "react-redux";
// import { Navigate, Outlet, useLocation } from "react-router-dom";

// const PrivateRoute = ({ publicPage = false, adminOnly = false }) => {
//   const { user } = useSelector((state) => state.auth);
//   const location = useLocation();

//   const isAdmin = user?.roles?.includes("ROLE_ADMIN");
//   const isSeller = user?.roles?.includes("ROLE_SELLER");
//   const isUser = user && !isAdmin && !isSeller;

//   // -----------------------
//   // PUBLIC PAGES (login/register)
//   // -----------------------
//   if (publicPage) {
//     return user ? <Navigate to="/" /> : <Outlet />;
//   }

//   // -----------------------
//   // ADMIN-ONLY ROUTES
//   // -----------------------
//   if (adminOnly) {
//     if (isAdmin) return <Outlet />;

//     // Sellers may access only limited admin pages
//     if (isSeller) {
//       const sellerAllowedPaths = [
//         "/admin/products",
//         "/admin/orders"
//       ];

//       const allowed = sellerAllowedPaths.some(path =>
//         location.pathname.startsWith(path)
//       );

//       return allowed ? <Outlet /> : <Navigate to="/" replace />;
//     }

//     // Normal user → reject
//     return <Navigate to="/" replace />;
//   }

//   // -----------------------
//   // ALL OTHER PRIVATE ROUTES (checkout)
//   // -----------------------
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   return <Outlet />;
// };

// export default PrivateRoute;
import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const PrivateRoute = ({ publicPage = false, adminOnly = false }) => {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const isAdmin = user?.roles?.includes("ROLE_ADMIN");
  const isSeller = user?.roles?.includes("ROLE_SELLER");

  // Public pages cannot be accessed when logged in
  if (publicPage) {
    return user ? <Navigate to="/" /> : <Outlet />;
  }

  // Must be logged in for all protected routes
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Admin-only section
  if (adminOnly) {
    if (isAdmin) return <Outlet />;

    // Seller can only access limited admin routes
    if (isSeller) {
      const allowed = [
        "/admin/orders",
        "/admin/products",
      ].some((path) => location.pathname.startsWith(path));

      return allowed ? <Outlet /> : <Navigate to="/" replace />;
    }

    return <Navigate to="/" replace />;
  }

  // Normal authenticated: admin or seller or user
  return <Outlet />;
};

export default PrivateRoute;
