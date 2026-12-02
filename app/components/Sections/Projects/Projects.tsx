import { Fragment } from 'react';
import styles from './Projects.module.css';
import { projects } from './projectsInfo';

export default function Projects() {
	return (
		<div className={styles.wrapper} id="projects">
			<h2 className={styles.title}>
				Some of my projects:
			</h2>
			<div className={styles.projectsOuterWrapper}>
				<div className={styles.projectsWrapper}>
					{
						projects.map(project => {
							return (
								<div key={project.title} className={styles.project}>
									<div>
										<h2>
											{project.title}
										</h2>
										<p>
											{project.description}
										</p>
									</div>
									<ul className={styles.tags}>
										{project.tags.map(tag => (
											<li key={tag} className={styles.tag}>{tag}</li>
										))}
									</ul>
									<div className={styles.links}>
										{project.links.map((link, index) => (
											<Fragment key={link.label}>
												{index > 0 && <span aria-hidden="true">·</span>}
												<a
													href={link.url}
													target="_blank"
													rel="noreferrer"
													aria-label={`${project.title}: ${link.label}`}
												>
													{link.label}
												</a>
											</Fragment>
										))}
									</div>
								</div>
							)
						})
					}
				</div>
			</div>
		</div>
	);
}