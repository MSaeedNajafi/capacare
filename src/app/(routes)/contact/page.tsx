import { Section } from '@/components/section';
import { MdLocationOn } from 'react-icons/md'; // Material Design location icon
import { MdEmail } from 'react-icons/md'; // Material Design email icon

const Contact = () => {
  return (
    <Section verticalPadding={false}>
      <div className="pb-16 lg:pt-16">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold">
            GET IN <span className="text-red-500">TOUCH</span>
          </h1>
        </div>

        {/* Main Image */}
        <div className="mb-12">
          <img
            src="/placeholders/get-in-touch.jpg"
            alt="Medical professionals in surgical attire"
            className="h-[400px] w-full rounded-lg object-cover shadow-lg"
          />
        </div>

        {/* Contact Information Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* International Office */}
          <div className="rounded-lg bg-white p-6 shadow-lg transition-shadow duration-300 hover:shadow-xl">
            <div className="mb-4 flex items-start gap-2">
              {/* Location Icon */}
              <MdLocationOn className="mt-1 h-5 w-5 text-gray-500" />
              <div>
                <h2 className="mb-2 text-xl font-semibold">Capacare International</h2>
                <p className="text-gray-600">
                  c/o Dr. Håkon Bolkan
                  <br />
                  St-Olavs Hospital
                  <br />
                  Kirurgisk avdeling
                  <br />
                  Postboks 3250 Sluppen
                  <br />
                  N-7006 Trondheim
                  <br />
                  Norway
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Mail Icon */}
              <MdEmail className="h-5 w-5 text-gray-500" />
              <a href="mailto:post@capacare.org" className="text-blue-600 transition-colors duration-300 hover:text-blue-800">
                post@capacare.org
              </a>
            </div>
          </div>

          {/* Netherlands Office */}
          <div className="rounded-lg bg-white p-6 shadow-lg transition-shadow duration-300 hover:shadow-xl">
            <div className="mb-4 flex items-start gap-2">
              <MdLocationOn className="mt-1 h-5 w-5 text-gray-500" />
              <div>
                <h2 className="mb-2 text-xl font-semibold">Capacare Netherlands</h2>
                <p className="mb-2 text-gray-600">SBI: 94996</p>
                <p className="mb-2 text-gray-600">For more information on Capacare NL:</p>
                <a href="#" className="mb-2 block text-blue-600 transition-colors duration-300 hover:text-blue-800">
                  Official launch of Capacare Netherlands
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MdEmail className="h-5 w-5 text-gray-500" />
              <a href="mailto:capacarenetherlands@capacare.org" className="text-blue-600 transition-colors duration-300 hover:text-blue-800">
                capacarenetherlands@capacare.org
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
