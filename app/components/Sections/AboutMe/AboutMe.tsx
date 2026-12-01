import Figures from '../../../assets/Figures/Figures';
import styles from './AboutMe.module.css';

export default function AboutMe() {
	return (
		<div className={styles.aboutMe} id="aboutMe">
			<h2 className={styles.title}>About Me</h2>
			<p>
				Since I was young,
				I have been fascinated by natural sciences, math and technology,
				and nowadays I try to channel that passion through programming. <br />
				I am  keen on math research, always trying to learn something new, specially in the fields of Machine Learning, probability and statistics.
				I specialize in Solidity, TypeScript and Python, but I&lsquo;m interested in all exponential technologies,
				especially everything related to Blockchain and AI.
			</p>
			<p>
				I have experience working in the blockchain and software development industry.<br />
				I am pursuing a degree in Data and Computer Science at the University of Buenos Aires.
			</p>
			<Figures />
		</div>
	)
}