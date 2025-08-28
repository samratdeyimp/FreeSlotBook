import { ChevronDown, CircleX, Lock } from "lucide-react";

function FormPopup({isOpen, onClose}) {
    if (!isOpen) return null;
    return <div className="fixed h-full w-full bg-gray-600/75 bottom-0 left-0 right-0 flex justify-center items-center">
        <div className="bg-white rounded-xl py-3 px-5 w-80 shadow-lg">
            <div className="flex-1">
                <div className="flex justify-between items-center"> <h1 className="text-[#181611] text-lg font-bold leading-tight tracking-[-0.015em]  text-left pt-3">
                    Confirm Your Slot
                </h1>
                    <CircleX className="w-5 h-5" onClick={onClose}/>
                </div>

                <div className="flex items-center gap-4 bg-white  min-h-[72px] py-2">
                    <div
                        className="text-[#181611] flex items-center justify-center rounded-lg bg-[#f5f3f0] shrink-0 size-12"
                        data-icon="Phone"
                        data-size="24px"
                        data-weight="regular"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24px"
                            height="24px"
                            fill="#5771ff"
                            viewBox="0 0 256 256"
                        >
                            <path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z"></path>
                        </svg>
                    </div>
                    <div className="flex flex-col justify-center">
                        <p className="text-[#181611] text-sm font-medium leading-normal line-clamp-1">
                            July 26, 2024, 8:00 PM
                        </p>
                        <p className="text-[#8a8060] text-xs font-normal leading-normal line-clamp-2">
                            Consultancy will happen via phone call.
                        </p>
                    </div>
                </div>
                <form action="#" className="space-y-4">
                    <div>
                        <label className="text-xs font-medium text-gray-600" for="full_name">Full Name</label>
                        <input className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition text-sm" id="full_name" placeholder="Enter your full name" type="text" />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-600" for="qualification">Qualification</label>
                        <input className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition text-sm" id="qualification" placeholder="Enter your qualification" type="text" />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-600" for="mobile_number">Mobile Number</label>
                        <input className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition text-sm" id="mobile_number" placeholder="Enter your mobile number" type="tel" />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-600" for="experience">Course</label>
                        <div className="relative mt-1">
                            <select className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition text-sm" id="experience">
                                <option disabled="" selected="" value="">Select Course</option>
                                <option value="one">One</option>
                                <option value="two">Two</option>
                                <option value="three">Three</option>
                                <option value="four">Four</option>
                                <option value="five_plus">5+</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">

                                <ChevronDown className="w-4 h-4 text-gray-600" />
                            </div>
                        </div>
                    </div>
                    <button className="w-full bg-yellow-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-yellow-600 transition-colors duration-300 shadow-md text-sm" type="submit">
                        Confirm Slot
                    </button>
                </form>
                <p className="text-xs text-gray-500 text-center mt-4 flex items-center justify-center">

                    <Lock className="inline w-4 h-4 mr-1" />
                    We don't spam. Your details are safe with us.
                </p>
            </div>
        </div>
    </div>;
}
export default FormPopup;