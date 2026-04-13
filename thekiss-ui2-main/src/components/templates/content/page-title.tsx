interface Props {
  title: string;
}

const PageTitle: React.FC<Props> = ({ title }) => {
  return <h1 className="mb-6 break-words text-txt">{title}</h1>;
};

export default PageTitle;
