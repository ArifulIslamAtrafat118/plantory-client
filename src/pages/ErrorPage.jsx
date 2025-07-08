import React from "react";
import { useRouteError, Link } from "react-router";
import { BiError } from "react-icons/bi";

const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div className="min-h-screen bg-green-100 dark:bg-gray-900 flex flex-col justify-center items-center px-6 text-center">
      <BiError className="text-red-500 text-6xl mb-4" />
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Oops!</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        Sorry, an unexpected error has occurred.
      </p>
      <p className="text-sm text-red-500 mb-6">
        {error.statusText || error.message}
      </p>
      <Link
        to="/"
        className="inline-block bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-2 rounded transition"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;
