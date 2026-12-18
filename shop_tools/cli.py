"""CLI-интерфейс пакета shop-tools."""

import argparse
import sys

from shop_tools.report import main as report_main


def main(argv=None):
    parser = argparse.ArgumentParser(prog="shop-tools", description="Утилиты магазина shop")
    sub = parser.add_subparsers(dest="command", required=True)

    rep = sub.add_parser("report", help="Сформировать отчёт по каталогу")
    rep.add_argument("category", nargs="?", default=None, help="Название категории")
    rep.add_argument("--limit", type=int, default=None, help="Ограничить число строк")

    args = parser.parse_args(argv)
    if args.command == "report":
        report_argv = ["report.py"]
        if args.category:
            report_argv.append(args.category)
        code = report_main(report_argv)
        return code
    return 0


if __name__ == "__main__":
    sys.exit(main())
