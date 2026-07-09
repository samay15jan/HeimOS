import React, { forwardRef } from 'react';

const Loader = forwardRef(({ markRef }, ref) => (
  <div className="loader" id="loader" ref={ref}>
    <div className="loader-mark" id="loaderMark" ref={markRef}>
      <img
        id="logoBars"
        aria-hidden="true"
        src="/assets/logo.png"
        alt=""
      />
    </div>
  </div>
));

Loader.displayName = 'Loader';
export default Loader;
