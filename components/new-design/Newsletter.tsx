import Button, { ButtorStyleEnum } from "../Button/Button";

export default function Newsletter() {
  return (
    <section className="bg-gray-100 py-10 text-center">
      <h2 className="text-lg font-semibold">Subscribe on our newsletter</h2>
      <p className="text-sm text-gray-600 mb-4">
        Get daily news on upcoming offers from many suppliers all over the world
      </p>
      <div className="flex justify-center">
        <input
          type="email"
          placeholder="Email"
          className="border rounded-l-sm px-4 py-2 w-64 focus:outline-none"
        />
        <Button variant={ButtorStyleEnum.PRIMARY}>Subscribe</Button>
      </div>
    </section>
  );
}
