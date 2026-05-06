import { BarLoader } from "react-spinners";

export default function Loading() {
  return (
    <div className="flex justify-center mt-20">
      <BarLoader width={200} color="#9333ea" />
    </div>
  );
}