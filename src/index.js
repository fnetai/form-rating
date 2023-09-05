"use strict";

import React from 'react';
import Base from "@flownet/form-node-core/dist/zero";

import Rating from '@mui/material/Rating';

export default (props) => {

    const [inputValue] = React.useState(props.input?.value || 0);
    const [inputPrecision] = React.useState(props.input?.precision || 0.5);

    return (
        <Base {...props}>
            <Rating
                defaultValue={inputValue}
                precision={inputPrecision}
                sx={{ fontSize: "calc(2.5vh + 2.5vw)" }} />
        </Base>
    );
}