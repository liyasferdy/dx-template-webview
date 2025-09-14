const NotFoundException = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <h1>Page Not Found 404</h1>
      <p>The page you are looking for does not exist.</p>
      <p>Please try again or return to the home page.</p>
    </div>
  );
};

export default NotFoundException;
