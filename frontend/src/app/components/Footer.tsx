import React from 'react';

const Footer: React.FC = () => {
  return (
    <div className="bg-[#1A237E] py-10 rounded-2xl text-white shadow-lg">
      {/* بخش منوها */}
      <div className="flex flex-wrap justify-center sm:justify-start gap-10 px-6 text-center sm:text-left">
        {[1, 2, 3, 4].map((_, index) => (
          <div key={index} className="w-full sm:w-auto">
            <span className="font-bold block pb-2.5 text-lg transition-transform transform hover:scale-105">
              نام منو {index + 1}
            </span>
            <hr className="border-gray-300 mx-auto sm:mx-0 w-20" />
            <ul className="my-2.5 space-y-2">
              {['item 1', 'item 2', 'item 3', 'item 4'].map((item, i) => (
                <li 
                  key={i} 
                  className="hover:text-gray-200 cursor-pointer transition duration-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <hr className="my-4 border-gray-400" />

      {/* بخش کپی‌رایت */}
      <div className="flex justify-center text-center px-4">
        <span className="text-sm">
          تمام حقوق برای نیما تحریر محفوظ است و در صورت کپی پیگرد قانونی دارد.
        </span>
      </div>
    </div>
  );
};

export default Footer;