import React from 'react';
import Banner from '../component/Banner';
import NewPlants from '../component/NewPlants';
import PlantCareTips from '../component/PlantCareTips';
import OurServices from '../component/OurServices';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data=useLoaderData()
    return (
        <div>
            <Banner></Banner>
            <NewPlants data={data}></NewPlants>
            <PlantCareTips></PlantCareTips>
            <OurServices></OurServices>
        </div>
    );
};

export default Home;