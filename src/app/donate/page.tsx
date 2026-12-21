import { Suspense } from "react";
import DonatePage from "@/components/donor/DonatePage";

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DonatePage />
    </Suspense>
  );
};

export default Page;