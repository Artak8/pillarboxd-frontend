import Button from '@/components/ui/button';
import HeroText from '@/components/ui/hero-text';

import './Start.scss';

function Start() {
    // Create the start page
    return (
        <>
            <HeroText header="Pillarboxd" tagline="A platform for film lovers, made by film lovers." />
            <Button id="start-button" href="/login">Get started — it's free!</Button>
        </>
    );
}

export default Start;