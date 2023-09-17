"use strict";

import React from 'react';
import Layout from "@flownet/react-layout-asya";

import Rating from '@mui/material/Rating';

export default (props) => {

    const [inputValue] = React.useState(props.input?.value || 0);
    const [inputPrecision] = React.useState(props.input?.precision || 0.5);

    return (
        <Layout {...props}>
            <Rating
                defaultValue={inputValue}
                precision={inputPrecision}
                sx={{ fontSize: "calc(2.5vh + 2.5vw)" }} />
        </Layout>
    );
}