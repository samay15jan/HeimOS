import React, { forwardRef } from 'react';
import Logo from "../../assets/logo.png"

const Loader = forwardRef(({ markRef }, ref) => (
  <div className="loader" id="loader" ref={ref}>
    <div className="loader-mark" id="loaderMark" ref={markRef}>
      <img
        id="logoBars"
        aria-hidden="true"
        src={Logo}
        alt=""
      />
    </div>
  </div>
));

Loader.displayName = 'Loader';
export default Loader;
