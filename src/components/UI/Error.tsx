type TErrorProps = {
  message:string;
}

export default function Error({ message }:TErrorProps) {
  return <p className="text-red-700 text-[14px] font-semibold mt-1">{message}</p>;
}
