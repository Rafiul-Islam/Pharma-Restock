interface Props {
  message?: string;
}

const DEFAULT_MESSAGE = "⚠️ Something went wrong while loading the data. Please try again later.";

const SectionErrorMessage = ({message = DEFAULT_MESSAGE}: Props) => {
  return (
    <p>{message}</p>
  );
};

export default SectionErrorMessage;