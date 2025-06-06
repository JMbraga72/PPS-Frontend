interface TitleProps {
  textValue: string;
}

function Title({ textValue }: TitleProps) {
  return (
    <h1 className="absolute text-sm md:text-xl font-semibold text-[var(--client-color)] dark:text-[var(--client-color-dark)] text-center w-40 md:w-auto left-1/2 transform -translate-x-1/2">
      {textValue}
    </h1>
  );
}

export default Title;
