import { HeaderDesktop } from './HeaderDesktop';
import { HeaderMobile } from './HeaderMobile';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export function Header() {

    const isWideScreen = useMediaQuery('(min-width: 1281px)');

    return isWideScreen
        ? <HeaderDesktop />
        : <HeaderMobile />;
}
