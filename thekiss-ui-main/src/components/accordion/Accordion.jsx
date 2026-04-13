import PropTypes from "prop-types";
import { Box, Collapse } from "@mui/material";
import { useState } from "react";
import { AccordionTitle } from "./AccordionTitle";

export const Accordion = ({ preset, label, children }) => {
  const [isOpen, setIsOpen] = useState(preset);

  const toggle = () => {
    setIsOpen((was) => !was);
  };

  return (
    <Box sx={{ mt: 2, mb: 4 }}>
      <AccordionTitle open={isOpen} onClick={toggle}>
        {label}
      </AccordionTitle>
      <Collapse in={isOpen} sx={{ mt: 5 }} timeout="auto" unmountOnExit>
        {children}
      </Collapse>
    </Box>
  );
};
Accordion.propTypes = {
  preset: PropTypes.bool,
  label: PropTypes.string.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

Accordion.defaultProps = {
  preset: false,
};
