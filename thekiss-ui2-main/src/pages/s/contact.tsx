interface Props {}

const ContactPage: React.FC<Props> = () => {
  return (
    <div className="">
      <h5 className=" text-txt">
        If you need to contact our team, please send an email to :{" "}
        <a href="mailto:thekiss@belvedere.att">{`thekiss@belvedere.at`}</a>
      </h5>
    </div>
  );
};

export default ContactPage;
