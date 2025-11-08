import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSpa,
  faChevronRight,
  faInfoCircle,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";
import ProgramDetailModal from "../../Components/modals/ProgramDetailModal";
import ApplicationModal from "../../Components/modals/ApplicationModal";
import Notification from "../../Components/Notification";
import { programDetails, facultyCourses } from "../../programs";
import GetStartedSection from "../../Components/GetStartedSection";

const Beauty = () => {
  // Modal states
  const [isProgramDetailModalOpen, setIsProgramDetailModalOpen] =
    useState(false);
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState(null);

  // Notification state
  const [notification, setNotification] = useState({
    show: false,
    message: "",
    type: "info",
    duration: 3000,
  });

  // Filter beauty programs
  const beautyPrograms =
    facultyCourses?.beauty
      ?.map((item) => {
        const program = programDetails?.[item.value];
        return program ? { ...program, id: item.value } : null;
      })
      .filter(Boolean) || [];

  // Notification handlers
  const showNotification = (message, type = "info", duration = 3000) => {
    setNotification({
      show: true,
      message,
      type,
      duration,
    });
  };

  const dismissNotification = () => {
    setNotification((prev) => ({ ...prev, show: false }));
  };

  // Modal handlers
  const openProgramDetailModal = (programId) => {
    if (!programDetails[programId]) {
      showNotification("Program details not available", "error");
      return;
    }
    setSelectedProgramId(programId);
    setIsProgramDetailModalOpen(true);
  };

  const closeProgramDetailModal = () => {
    setIsProgramDetailModalOpen(false);
    setSelectedProgramId(null);
  };

  const openApplicationModal = () => {
    setIsApplicationModalOpen(true);
  };

  const closeApplicationModal = () => {
    setIsApplicationModalOpen(false);
  };

  return (
    <section id="beauty" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-10xl">
        <div className="text-center mb-16">
          <h2 className="relative inline-block mb-4 text-3xl font-bold text-[#001f3f]">
            Beauty & Wellness Programs
            <span className="absolute bottom-[-12px] left-1/2 transform -translate-x-1/2 w-20 h-1 bg-yellow-500 rounded-full"></span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            Professional training in beauty and wellness services
          </p>
        </div>

        <article className="bg-white rounded-xl p-6 shadow-md transition-all duration-200 border border-gray-200 hover:shadow-lg hover:border-yellow-500 hover:-translate-y-1">
          <h3 className="text-gray-900 pb-4 mb-6 border-b-2 border-yellow-300 flex items-center gap-3 text-xl font-bold">
            <FontAwesomeIcon icon={faSpa} className="text-yellow-500" />
            Our Beauty & Wellness Programs
          </h3>

          {beautyPrograms.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">
                No programs available at this time. Please check back later.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {beautyPrograms.map((program) => (
                <div
                  key={program.id}
                  className="bg-gray-50 p-5 rounded-lg transition-all duration-200 border border-gray-200 flex flex-col hover:shadow-md hover:border-yellow-500 hover:-translate-y-1 min-h-[250px]"
                >
                  <h4 className="mb-3 text-gray-900 flex items-center gap-2 text-lg font-semibold">
                    {program.icon && (
                      <FontAwesomeIcon
                        icon={
                          program.icon === "fa-spa"
                            ? faSpa
                            : program.icon === "fa-info-circle"
                            ? faInfoCircle
                            : faLightbulb
                        }
                        className="text-yellow-500"
                      />
                    )}
                    {program.title}
                  </h4>
                  <p className="mb-6 text-gray-600 text-base flex-grow">
                    {program.description.split(". ")[0]}.
                  </p>
                  <div className="mt-auto">
                    <div className="flex justify-between items-center mb-3">
                      <div className="text-sm text-gray-900 flex items-center">
                        <FontAwesomeIcon
                          icon={faInfoCircle}
                          className="text-yellow-500 mr-2"
                        />
                        {program.duration || "Duration varies"}
                      </div>
                      {program.certification && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">
                          {program.certification}
                        </span>
                      )}
                    </div>
                    <button
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-5 bg-[#001f3f] text-white rounded-full font-medium text-sm transition-all hover:bg-gray-800 hover:shadow-sm"
                      onClick={() => openProgramDetailModal(program.id)}
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                      Program Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>

        {/* Get Started Section */}
        <GetStartedSection
          openApplicationModal={openApplicationModal}
          showNotification={showNotification}
        />
      </div>

      {/* Modals */}
      {isProgramDetailModalOpen && (
        <ProgramDetailModal
          programId={selectedProgramId}
          onClose={closeProgramDetailModal}
          onApply={() => {
            closeProgramDetailModal();
            openApplicationModal();
          }}
        />
      )}

      <ApplicationModal
        isOpen={isApplicationModalOpen}
        onClose={closeApplicationModal}
        faculty="beauty"
        selectedProgram={selectedProgramId}
      />

      {/* Notification Component */}
      <Notification
        notification={notification}
        onDismiss={dismissNotification}
      />
    </section>
  );
};

export default Beauty;
