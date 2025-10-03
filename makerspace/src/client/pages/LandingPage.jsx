import React from "react";
 // Tailwind CSS included here

function LandingPage() {
    return (
        <div>
          {/* Full-screen Image Section */}
          <div className="relative w-screen h-screen">
            <img
              src="/3D-Printing.jpg" // Replace with your image path
              alt="3D Printer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      );
}

export default LandingPage;
