"""Сравнение медленной и быстрой сборки большого отчёта (cProfile + timeit)."""

import cProfile
import io
import pstats
import timeit

from tools.report import average_price, format_money, parse_price

SAMPLE_ROWS = [(f"Product {i}", f"{100 + i}.50") for i in range(10000)]


def build_report_slow(rows, category="All"):
    """Медленный вариант: конкатенация строк в цикле O(N^2)."""
    text = f"Отчёт по каталогу: {category}\n"
    if not rows:
        return text + "Товаров не найдено\n"
    prices = []
    for name, raw_price in rows:
        price = parse_price(raw_price)
        prices.append(price)
        text = text + f"- {name}: {format_money(price)}\n"
    text = text + f"Товаров: {len(prices)}\n"
    text = text + f"Средняя цена: {format_money(average_price(prices))}\n"
    return text


def build_report_fast(rows, category="All"):
    """Быстрый вариант: накопление в список и единый join O(N)."""
    lines = [f"Отчёт по каталогу: {category}"]
    if not rows:
        lines.append("Товаров не найдено")
        return "\n".join(lines) + "\n"
    prices = []
    for name, raw_price in rows:
        price = parse_price(raw_price)
        prices.append(price)
        lines.append(f"- {name}: {format_money(price)}")
    lines.append(f"Товаров: {len(prices)}")
    lines.append(f"Средняя цена: {format_money(average_price(prices))}")
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    assert build_report_slow(SAMPLE_ROWS) == build_report_fast(SAMPLE_ROWS)

    pr = cProfile.Profile()
    pr.enable()
    build_report_slow(SAMPLE_ROWS)
    pr.disable()

    s = io.StringIO()
    pstats.Stats(pr, stream=s).sort_stats("tottime").print_stats(8)
    print("=== cProfile (медленный вариант, топ-8 по tottime) ===")
    print(s.getvalue())

    t_slow = timeit.timeit(lambda: build_report_slow(SAMPLE_ROWS), number=20)
    t_fast = timeit.timeit(lambda: build_report_fast(SAMPLE_ROWS), number=20)
    print(f"timeit (20 прогонов по 10 000 строк): slow = {t_slow:.4f} с, fast = {t_fast:.4f} с")
    print(f"Ускорение: в {t_slow / t_fast:.2f} раз(а)")
