import React from 'react';
import styled from 'styled-components';

const CustomFooter = styled.footer`
    width: 100%;
    height: 100px;
    background-color: black;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: auto;

    ul {
        display: flex;
        justify-content: center;
        list-style: none;
        gap: 30px;
        padding: 0;
        margin: 0;
    }

    li a {
        color: white;
        text-decoration: none;
        font-weight: bold;
        transition: color 0.3s ease;

        &:hover {
            color: #f0ad4e;
        }
    }
`;

export const Footer = () => {
    return (
        <CustomFooter>
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/contact">Contact</a></li>
                <li><a href="/services">Services</a></li>
                <li><a href="/images">Images</a></li>
            </ul>
        </CustomFooter>
    );
};