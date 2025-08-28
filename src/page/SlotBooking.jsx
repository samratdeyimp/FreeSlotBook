import React from "react";
import { ChevronLeft, ChevronRight, Calendar, Lock, Expand, ChevronDown, CircleX, HandHelping } from "lucide-react";
import { useState } from "react";
import FormPopup from "./FormPopup";

const timeSlots = [
   {date: '2025-08-23', slots: [{time:'8:00 PM',booked:true},{time:'8:30 PM',booked:true},{time:'9:00 PM',booked:false},{time:'9:30 PM',booked:false},{time:'10:00 PM',booked:true},{time:'10:30 PM',booked:false},]},
   {date: '2025-08-24', slots: [{time:'8:00 PM',booked:false},{time:'8:30 PM',booked:true},{time:'9:00 PM',booked:false},{time:'9:30 PM',booked:false},{time:'10:00 PM',booked:true},{time:'10:30 PM',booked:false},]},
   {date: '2025-08-25', slots: [{time:'8:00 PM',booked:true},{time:'8:30 PM',booked:true},{time:'9:00 PM',booked:false},{time:'9:30 PM',booked:false},{time:'10:00 PM',booked:true},{time:'10:30 PM',booked:false},]},
   {date: '2025-08-26', slots: [{time:'8:00 PM',booked:false},{time:'8:30 PM',booked:true},{time:'9:00 PM',booked:false},{time:'9:30 PM',booked:true},{time:'10:00 PM',booked:true},{time:'10:30 PM',booked:false},]},
]

/**
 * Transforms an array of time slot objects for display.
 * @param {Array} slots - An array of time slot objects.
 * @returns {Array} The transformed array with 'Today', 'Tomorrow', or weekday labels.
 */
const getTransformedTimeSlots = (slots) => {
    // 1. Basic error handling: check if the input is a non-empty array.
    if (!Array.isArray(slots) || slots.length === 0) {
        console.error("Input must be a non-empty array.");
        return [];
    }
    
    const now = new Date();
    const currentHour = now.getHours();
    
    let startIndex = 0;
    
    // 2. Determine the starting point based on the current time.
    // If the current time is 7 PM (19:00) or later, skip today's slots.
    if (currentHour >= 19) {
        startIndex = 1;
    }
    
    // 3. Get date strings for comparison.
    const todayDateStr = now.toISOString().split('T')[0];
    const tomorrow = new Date(now); // Create a new Date object to avoid modifying 'now'
    tomorrow.setDate(now.getDate() + 1);
    const tomorrowDateStr = tomorrow.toISOString().split('T')[0];
    
    // 4. Filter the array based on the determined start index.
    const filteredSlots = slots.slice(startIndex);
    
    // 5. Transform the filtered array for display.
    return filteredSlots.map((slot, index) => {
        // 6. Robust date parsing and error handling for each slot.
        const slotDate = new Date(slot.date);
        if (isNaN(slotDate.getTime())) {
            console.error(`Invalid date found: ${slot.date}`);
            return null; // Return null for invalid entries
        }

        let displayDate = slotDate.toLocaleDateString('en-IN', { weekday: 'short' });
        
        // 7. Apply 'Today' and 'Tomorrow' logic based on the index in the filtered array.
        if (index === 0) {
            // The first element is either 'Today' or 'Tomorrow'
            displayDate = startIndex === 0 ? 'Today' : 'Tomorrow';
        } else if (index === 1) {
            // The second element is 'Tomorrow' only if the first element was 'Today'
            if (startIndex === 0) {
                displayDate = 'Tomorrow';
            }
        }
        
        return {
            ...slot,
            displayDate: displayDate,
            isSelected: index === 0
        };
    }).filter(slot => slot !== null); // 8. Filter out any invalid (null) entries
};
export const SlotBooking = () => {
    const [isFormOpen, setIsFormOpen] = useState(true);
      const transformedSlots = getTransformedTimeSlots(timeSlots);
      console.log(transformedSlots)
     const [selectedDate, setSelectedDate] = useState(transformedSlots[0]?.date || null);
const [presentTimeSlots, setPresentTimeSlots] = useState(transformedSlots[0]?.slots || []);
console.log("Present Time Slots:", presentTimeSlots);
    // Handle click event to update the state
    const handleDateSelect = (date) => {
        setSelectedDate(date);
         const slotsForDate = transformedSlots.find(slot => slot.date === date)?.slots || [];
        setPresentTimeSlots(slotsForDate);
    };
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <header className="bg-[#5771ff] text-white p-6 rounded-b-3xl shadow-lg">
          <h1 className="text-2xl font-bold">
            Book Your Free Session <Calendar className="inline w-6 h-6" />
          </h1>
          <p className="mt-2 text-base opacity-90">
            Get expert advice to find your dream college. It's free!
          </p>
        </header>
        <main className="flex-grow flex flex-col p-4 pt-6">
          <div className="w-full max-w-md mx-auto pb-32">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Pick a time slot
            </h2>
            <div className="relative">
              <button className="absolute left-0 top-1/2 -translate-y-1/2  bg-white/80 rounded-full p-1 shadow-md flex justify-center items-center h-8 w-8">
                <ChevronLeft className="w-5 h-5 text-gray-600 flex-shrink-0" />
              </button>
              <div className="flex overflow-x-auto space-x-6 pb-3 snap-x snap-mandatory hide-scrollbar pl-10 pr-10">
                {getTransformedTimeSlots(timeSlots).map((timeSlot) => (
                  <div
                  onClick={() => handleDateSelect(timeSlot.date)} key={timeSlot.date} className={`flex-shrink-0 w-28 text-center snap-center ${selectedDate === timeSlot.date?"border-[#f2b80c] border-2 rounded-xl":""}`}>
                    <p className={`text-base font-semibold  ${selectedDate === timeSlot.date?"text-[#f2b80c] font-bold ":"text-gray-800"}`}>{timeSlot.displayDate}</p>
                    <p className={`text-xs  ${selectedDate === timeSlot.date?"text-[#f2b80c] font-semibold":"text-[#5771ff]"}`}>{timeSlot.slots.filter(slot => !slot.booked).length} Slots Available</p>
                  </div>
                ))}
                
              </div>
              <button
                className="absolute right-0 top-1/2 -translate-y-1/2 
             bg-white/80 rounded-full shadow-md
             flex items-center justify-center
             w-8 h-8"
              >
                <ChevronRight className="w-5 h-5 text-gray-600 flex-shrink-0" />
              </button>
            </div>
            <div className="border-t border-gray-200 my-3"></div>
            <div className="grid grid-cols-3 gap-3.5">
{presentTimeSlots.map((slot, index) => {
    
    return (
          <button key={index} disabled={slot?.booked} className={`p-4 border-gray-300 border text-center rounded-xl  ${slot?.booked?"    text-gray-400 bg-gray-100 cursor-not-allowed":"    text-gray-800 hover:border-[#5771ff] hover:bg-[#5771ff]/10 transition-colors"}`}>
                <p className="font-semibold">{slot?.time}</p>
                {slot?.booked && <p className="text-xs">Already Booked</p>}
              </button>)
              
})}


              {/* <button className="p-4 border border-gray-300 rounded-xl text-center text-gray-400 bg-gray-100 cursor-not-allowed">
                <p className="font-semibold">08:00 PM</p>
                <p className="text-xs">Already Booked</p>
              </button>
              <button className="p-4 border border-[#5771ff] bg-[#5771ff]/10 rounded-xl text-center text-[#5771ff] transition-transform transform hover:scale-105">
                <p className="font-semibold">08:30 PM</p>
              </button>
              <button className="p-4 border border-gray-300 rounded-xl text-center text-gray-800 hover:border-[#5771ff] hover:bg-[#5771ff]/10 transition-colors">
                <p className="font-semibold">09:00 PM</p>
              </button>
              <button className="p-4 border border-gray-300 rounded-xl text-center text-gray-800 hover:border-[#5771ff] hover:bg-[#5771ff]/10 transition-colors">
                <p className="font-semibold">09:30 PM</p>
              </button>
              <button className="p-4 border border-gray-300 rounded-xl text-center text-gray-400 bg-gray-100 cursor-not-allowed">
                <p className="font-semibold">10:00 PM</p>
                <p className="text-xs">Already Booked</p>
              </button>
              <button className="p-4 border border-gray-300 rounded-xl text-center text-gray-800 hover:border-[#5771ff] hover:bg-[#5771ff]/10 transition-colors">
                <p className="font-semibold">10:30 PM</p>
              </button> */}
            </div>
            <div className="flex justify-center items-center w-full mt-16"><button className="text-[#ffff] px-6 py-2 rounded-xl text-base bg-[#5771ff] flex justify-center items-center gap-2 font-semibold"><HandHelping/>How We Help</button></div>
          </div>
          {/* <div className="fixed bottom-0 left-0 w-full">
            {" "}
            <div className="p-4 bg-white shadow-lg">
              <button className="w-full bg-[#f2b80c] text-gray-900 font-bold py-4 rounded-xl shadow-lg hover:opacity-90 transition-opacity" onClick={() => setIsFormOpen(true)}>
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-sm">Confirm Slot</span>
                  <div className="flex items-baseline">
                    <span className="text-gray-600 line-through text-base font-medium mr-2">
                      ₹299
                    </span>
                    <span className="text-xl font-bold text-green-600 group-hover:animate-bounce">
                      FREE
                    </span>
                  </div>
                </div>
              </button>
            </div>
          </div> */}
        </main>
      </div>

      <FormPopup isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </>
  );
};

