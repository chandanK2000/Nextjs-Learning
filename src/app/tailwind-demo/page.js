export default function TailwindDemo() {
  return (
    <div className="tw:min-h-[80vh] tw:bg-blue-100 tw:p-10" style={{margin:'20px'}}>

      <h1 className="tw:text-4xl tw:font-bold tw:text-blue-600 tw:text-center tw:mb-8">
        Welcome to Tailwind CSS
      </h1>

      <div className="tw:max-w-sm tw:mx-auto tw:bg-white tw:rounded-xl tw:shadow-lg tw:p-6">

        <h2 className="tw:text-2xl tw:font-semibold tw:text-gray-800 tw:mb-3">
          Student Dashboard
        </h2>

        <p className="tw:text-gray-600 tw:mb-5">
          Learn Next.js with practical examples.
        </p>

        <button className="tw:bg-blue-600 tw:text-white tw:px-5 tw:py-2 tw:rounded-lg">
          Get Started
        </button>

      </div>
    </div>
  );
}