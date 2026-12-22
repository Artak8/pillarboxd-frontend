import Button from '../../components/button/Button';
import HeroText from '../../components/hero-text/HeroText';
import './Start.scss';

function Start() {
    return (
        <>
            <HeroText header="Pillarboxd" tagline="A platform for film lovers, made by film lovers." />
            <Button id="start-button" href="/login">Get started — it's free!</Button>
        </>
    );
}

export default Start;