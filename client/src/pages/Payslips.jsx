import { useParams } from "react-router-dom";

const PrintPayslip = () => {
  const { id } = useParams();

  return (
    <div>
      <h1 className="text-xl font-bold">Payslip ID: {id}</h1>
    </div>
  );
};

export default PrintPayslip;