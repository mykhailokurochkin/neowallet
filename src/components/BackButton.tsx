'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';

export default function BackButton() {
  return (
    <button
      className="w-8 h-8 flex items-center justify-center text-primary text-lg rounded-full hover:bg-black/5 active:bg-black/10 transition-colors duration-200 cursor-pointer"
      onClick={() => window.history.back()}
    >
      <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4" />
    </button>
  );
}
