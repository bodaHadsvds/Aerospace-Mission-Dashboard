type ErrorMessageProps = {
  error?: unknown;
};

const ErrorMessage = ({ error }: ErrorMessageProps) => {
  if (!error) return null;

  const message =
    error instanceof Error ? error.message : "Unexpected error";

  return (
    <div className="text-red-500 text-center">
      {message}
    </div>
  );
};

export default ErrorMessage;