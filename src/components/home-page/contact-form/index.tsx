import Button from "../button";

const ContactForm = () => {
  return (
    <div className="max-w-xl mx-auto flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="font-medium md:text-lg">
          Email
        </label>
        <input
          type="text"
          name="email"
          id="email"
          placeholder="john@gmail.com"
          className="w-full md:px-6 md:py-4 px-4 py-2 border bg-transparent border-[#D6DDED] rounded-lg placeholder-[#8987A1] focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="font-medium md:text-lg">
          Name
        </label>
        <input
          type="text"
          name="name"
          id="name"
          placeholder="John Doe"
          className="w-full md:px-6 md:py-4 px-4 py-2 border bg-transparent border-[#D6DDED] rounded-lg placeholder-[#8987A1] focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="font-medium md:text-lg">
          Message
        </label>
        <textarea
          name="message"
          id="message"
          placeholder="write your message"
          className="w-full resize-none min-h-52 md:px-6 md:py-4 px-4 py-2 border bg-transparent border-[#D6DDED] rounded-lg placeholder-[#8987A1] focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <Button className="w-full">Get in Touch</Button>
    </div>
  );
};

export default ContactForm;
