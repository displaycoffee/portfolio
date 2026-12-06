/* Styles */
import './styles/icons.scss';

/* Scripts */
import type { IconsProps } from './scripts/icons-types';
import { icons } from '@/_core/data/icons';

export const Icon = (props: IconsProps) => {
	const { animate, isBold, name, shadowSize = 'x1', size } = props;
	const boldName = `${name}-bold`;
	const IconComponent = isBold && boldName in icons ? icons[boldName as IconNameType] : icons[name];
	const iconClass = 'icon-wrapper';

	// Create icon classes
	const iconClasses = [iconClass, `${iconClass}-${name}`];
	if (size) iconClasses.push(`${iconClass}-${size}`);
	if (shadowSize != 'none') iconClasses.push(`${iconClass}-shadow-${shadowSize}`);
	if (animate) iconClasses.push(`animate-${animate}`);

	return (
		<span className={iconClasses.join(' ')}>
			<IconComponent className={'icon'} aria-hidden={'true'} focusable={'false'} />
		</span>
	);
};
