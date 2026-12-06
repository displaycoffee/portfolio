/* Packages */
import IconCircleAlert from '~icons/lucide/circle-alert';
import IconCircleCheck from '~icons/lucide/circle-check';
import IconCircleX from '~icons/lucide/circle-x';
import IconInfo from '~icons/lucide/info';
import IconAngleLeft from '~icons/pixel/angle-left';
import IconAngleRight from '~icons/pixel/angle-right';
import IconAngleRightBold from '~icons/pixel/angle-right-bold';
import IconAngleUp from '~icons/pixel/angle-up';
import IconAngleUpBold from '~icons/pixel/angle-up-bold';
import IconBullet from '~icons/pixel/bullet';
import IconClose from '~icons/pixel/close';
import IconCloseBold from '~icons/pixel/close-bold';
import IconFilter from '~icons/pixel/filter';

/* Icons used in this project, keyed by their Lucide or pixel (src/_core/icons) name */
/* Note: only icons imported here are bundled, so add new icons here before using them by name */
/* Note: isBold uses the {name}-bold icon when there is one */
export const icons = {
	'angle-left': IconAngleLeft,
	'angle-right': IconAngleRight,
	'angle-right-bold': IconAngleRightBold,
	'angle-up': IconAngleUp,
	'angle-up-bold': IconAngleUpBold,
	bullet: IconBullet,
	'circle-alert': IconCircleAlert,
	'circle-check': IconCircleCheck,
	'circle-x': IconCircleX,
	close: IconClose,
	'close-bold': IconCloseBold,
	filter: IconFilter,
	info: IconInfo,
};
